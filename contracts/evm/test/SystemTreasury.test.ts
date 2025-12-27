import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { network } from "hardhat";
import { parseEther } from "viem";

describe("SystemTreasury", async function () {
    const { viem } = await network.connect();
    const [owner, user] = await viem.getWalletClients();
    const publicClient = await viem.getPublicClient();

    const TREASURY_RATIO = 600n;   // 60%
    const BASE_RATIO = 250n;        // 25%
    const COMMUNITY_RATIO = 150n;   // 15%
    const DENOMINATOR = 1000n;

    async function deployTreasury(
        treasuryRatio = TREASURY_RATIO,
        baseRatio = BASE_RATIO,
        communityRatio = COMMUNITY_RATIO
    ) {
        return await viem.deployContract("SystemTreasury", [
            treasuryRatio,
            baseRatio,
            communityRatio,
        ]);
    }

    it("should deploy with correct ratios", async function () {
        const treasury = await deployTreasury();

        assert.equal(await treasury.read.treasuryRatio(), TREASURY_RATIO);
        assert.equal(await treasury.read.baseRewardRatio(), BASE_RATIO);
        assert.equal(await treasury.read.communityRewardRatio(), COMMUNITY_RATIO);
    });

    it("should revert if ratios do not sum to denominator", async function () {
        await assert.rejects(
            async () => {
                await viem.deployContract("SystemTreasury", [500n, 300n, 300n]); // total 1100
            },
            /Invalid ratio/
        );
    });

    it("should correctly allocate ETH on receive()", async function () {
        const treasury = await deployTreasury();
        const amount = parseEther("10");

        // Send ETH to the treasury
        await user.sendTransaction({
            to: treasury.address,
            value: amount,
        });

        const treasuryBal = await treasury.read.treasuryBalance();
        const baseBal = await treasury.read.baseRewardBalance();
        const communityBal = await treasury.read.communityRewardBalance();

        assert.equal(treasuryBal, (amount * TREASURY_RATIO) / DENOMINATOR);
        assert.equal(baseBal, (amount * BASE_RATIO) / DENOMINATOR);
        assert.equal(communityBal, (amount * COMMUNITY_RATIO) / DENOMINATOR);
    });

    it("should allow owner to update allocation ratios", async function () {
        const treasury = await deployTreasury();

        await treasury.write.updateAllocation([200n, 300n, 500n]);

        assert.equal(await treasury.read.treasuryRatio(), 200n);
        assert.equal(await treasury.read.baseRewardRatio(), 300n);
        assert.equal(await treasury.read.communityRewardRatio(), 500n);
    });

    it("should prevent non-owner from updating allocation", async function () {
        const treasury = await deployTreasury();

        await assert.rejects(
            async () => {
                // Create a contract instance connected to the user wallet
                const treasuryAsUser = await viem.getContractAt(
                    "SystemTreasury",
                    treasury.address,
                    { client: { wallet: user } }
                );
                await treasuryAsUser.write.updateAllocation([200n, 300n, 500n]);
            },
            /OwnableUnauthorizedAccount/
        );
    });
});
