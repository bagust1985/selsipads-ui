import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { network } from "hardhat";
import { parseEther } from "viem";

describe("Fairlaunch", async function () {
    const { viem } = await network.connect();
    const [owner, user] = await viem.getWalletClients();
    const publicClient = await viem.getPublicClient();
    const testClient = await viem.getTestClient();

    const BASE_PRICE = parseEther("0.001"); // 0.001 ETH
    const SLOPE = parseEther("0.0000001");
    const MAX_SUPPLY = parseEther("1000000");
    const FEE_BPS = 200n; // 2%

    async function deployFairlaunch() {
        // Deploy ERC20 Mock
        const token = await viem.deployContract("ERC20Mock", [
            "SaleToken",
            "SALE",
            owner.account.address,
            MAX_SUPPLY,
        ]);

        // Deploy Treasury
        const treasury = await viem.deployContract("SystemTreasury", [
            600n, 250n, 150n // sum = 1000
        ]);

        const block = await publicClient.getBlock();
        const now = block.timestamp;

        // Deploy Fairlaunch
        const fairlaunch = await viem.deployContract("Fairlaunch", [
            token.address,
            treasury.address,
            BASE_PRICE,
            SLOPE,
            MAX_SUPPLY,
            now + 10n,
            now + 3600n,
            FEE_BPS,
        ]);

        // Transfer all tokens to Fairlaunch
        await token.write.transfer([fairlaunch.address, MAX_SUPPLY]);

        return { token, treasury, fairlaunch };
    }

    async function mineBlocks(seconds: number) {
        await testClient.increaseTime({ seconds });
        await testClient.mine({ blocks: 1 });
    }

    it("should not allow buy before start time", async function () {
        const { fairlaunch } = await deployFairlaunch();

        const fairlaunchAsUser = await viem.getContractAt(
            "Fairlaunch",
            fairlaunch.address,
            { client: { wallet: user } }
        );

        await assert.rejects(
            async () => {
                await fairlaunchAsUser.write.buy({ value: parseEther("1") });
            },
            /Not started/
        );
    });

    it("should allow buy after start time", async function () {
        const { fairlaunch } = await deployFairlaunch();

        // Mine blocks to move past start time
        await mineBlocks(15);

        const fairlaunchAsUser = await viem.getContractAt(
            "Fairlaunch",
            fairlaunch.address,
            { client: { wallet: user } }
        );

        // Should not throw
        await fairlaunchAsUser.write.buy({ value: parseEther("1") });

        const soldSupply = await fairlaunch.read.soldSupply();
        assert.ok(soldSupply > 0n, "Should have sold some tokens");
    });

    it("should reject buy after end time", async function () {
        const { fairlaunch } = await deployFairlaunch();

        // Mine blocks to move past end time
        await mineBlocks(4000);

        const fairlaunchAsUser = await viem.getContractAt(
            "Fairlaunch",
            fairlaunch.address,
            { client: { wallet: user } }
        );

        await assert.rejects(
            async () => {
                await fairlaunchAsUser.write.buy({ value: parseEther("1") });
            },
            /Ended/
        );
    });

    it("should send fee to treasury", async function () {
        const { fairlaunch, treasury } = await deployFairlaunch();

        await mineBlocks(20);

        const beforeBalance = await publicClient.getBalance({
            address: treasury.address,
        });

        const fairlaunchAsUser = await viem.getContractAt(
            "Fairlaunch",
            fairlaunch.address,
            { client: { wallet: user } }
        );

        await fairlaunchAsUser.write.buy({ value: parseEther("1") });

        const afterBalance = await publicClient.getBalance({
            address: treasury.address,
        });

        assert.ok(afterBalance > beforeBalance, "Treasury balance should increase");
    });

    it("should increase price after buy", async function () {
        const { fairlaunch } = await deployFairlaunch();

        await mineBlocks(20);

        const priceBefore = await fairlaunch.read.currentPrice();

        const fairlaunchAsUser = await viem.getContractAt(
            "Fairlaunch",
            fairlaunch.address,
            { client: { wallet: user } }
        );

        await fairlaunchAsUser.write.buy({ value: parseEther("1") });

        const priceAfter = await fairlaunch.read.currentPrice();

        assert.ok(priceAfter > priceBefore, "Price should increase after purchase");
    });

    it("should not allow buy when paused", async function () {
        const { fairlaunch } = await deployFairlaunch();

        await mineBlocks(20);

        // Pause the contract
        await fairlaunch.write.pause();

        const fairlaunchAsUser = await viem.getContractAt(
            "Fairlaunch",
            fairlaunch.address,
            { client: { wallet: user } }
        );

        await assert.rejects(
            async () => {
                await fairlaunchAsUser.write.buy({ value: parseEther("1") });
            },
            /EnforcedPause/ // OpenZeppelin v5 error
        );
    });
});
