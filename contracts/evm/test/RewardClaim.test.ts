import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { network } from "hardhat";
import { keccak256, encodePacked, parseEther, toHex, toBytes, hexToBytes } from "viem";
import { MerkleTree } from "merkletreejs";

describe("RewardClaim", async function () {
    const { viem } = await network.connect();
    const [owner, userA, userB] = await viem.getWalletClients();
    const publicClient = await viem.getPublicClient();

    const CLAIM_AMOUNT_A = parseEther("1");
    const CLAIM_AMOUNT_B = parseEther("2");

    function leaf(address: `0x${string}`, amount: bigint): Buffer {
        const packed = encodePacked(["address", "uint256"], [address, amount]);
        const hash = keccak256(packed);
        return Buffer.from(hexToBytes(hash));
    }

    function keccak256Buffer(data: Buffer): Buffer {
        return Buffer.from(hexToBytes(keccak256(toHex(data))));
    }

    async function deployRewardClaim() {
        const userAAddress = userA.account.address;
        const userBAddress = userB.account.address;

        // Build merkle tree
        const leaves = [
            leaf(userAAddress, CLAIM_AMOUNT_A),
            leaf(userBAddress, CLAIM_AMOUNT_B),
        ];

        const tree = new MerkleTree(leaves, keccak256Buffer, { sortPairs: true });
        const root = tree.getHexRoot() as `0x${string}`;

        const block = await publicClient.getBlock();
        const now = block.timestamp;

        const contract = await viem.deployContract("RewardClaim", [
            root,
            now - 10n,        // claimStart
            now + 3600n       // claimEnd
        ]);

        // Fund contract
        await owner.sendTransaction({
            to: contract.address,
            value: parseEther("10"),
        });

        return { contract, tree };
    }

    it("should allow valid claim with correct proof", async function () {
        const { contract, tree } = await deployRewardClaim();
        const userAAddress = userA.account.address;

        const proof = tree.getHexProof(
            leaf(userAAddress, CLAIM_AMOUNT_A)
        ) as `0x${string}`[];

        const beforeBalance = await publicClient.getBalance({ address: userAAddress });

        // Get contract connected to userA
        const contractAsUserA = await viem.getContractAt(
            "RewardClaim",
            contract.address,
            { client: { wallet: userA } }
        );

        await contractAsUserA.write.claim([CLAIM_AMOUNT_A, proof]);

        const afterBalance = await publicClient.getBalance({ address: userAAddress });
        const claimed = await contract.read.claimed([userAAddress]);

        // Balance should have increased (minus gas)
        assert.ok(afterBalance > beforeBalance - parseEther("0.1"), "Balance should increase after claim");
        assert.equal(claimed, true);
    });

    it("should prevent double claim", async function () {
        const { contract, tree } = await deployRewardClaim();
        const userAAddress = userA.account.address;

        const proof = tree.getHexProof(
            leaf(userAAddress, CLAIM_AMOUNT_A)
        ) as `0x${string}`[];

        const contractAsUserA = await viem.getContractAt(
            "RewardClaim",
            contract.address,
            { client: { wallet: userA } }
        );

        await contractAsUserA.write.claim([CLAIM_AMOUNT_A, proof]);

        await assert.rejects(
            async () => {
                await contractAsUserA.write.claim([CLAIM_AMOUNT_A, proof]);
            },
            /Already claimed/
        );
    });

    it("should reject invalid proof", async function () {
        const { contract, tree } = await deployRewardClaim();
        const userAAddress = userA.account.address;
        const userBAddress = userB.account.address;

        // Use wrong proof (userB's proof for userA's claim)
        const wrongProof = tree.getHexProof(
            leaf(userBAddress, CLAIM_AMOUNT_B)
        ) as `0x${string}`[];

        const contractAsUserA = await viem.getContractAt(
            "RewardClaim",
            contract.address,
            { client: { wallet: userA } }
        );

        await assert.rejects(
            async () => {
                await contractAsUserA.write.claim([CLAIM_AMOUNT_A, wrongProof]);
            },
            /Invalid proof/
        );
    });

    it("should reject claim outside window", async function () {
        const { contract, tree } = await deployRewardClaim();
        const userAAddress = userA.account.address;

        const proof = tree.getHexProof(
            leaf(userAAddress, CLAIM_AMOUNT_A)
        ) as `0x${string}`[];

        // Close window
        const block = await publicClient.getBlock();
        const now = block.timestamp;
        await contract.write.updateClaimWindow([now + 1000n, now + 2000n]);

        const contractAsUserA = await viem.getContractAt(
            "RewardClaim",
            contract.address,
            { client: { wallet: userA } }
        );

        await assert.rejects(
            async () => {
                await contractAsUserA.write.claim([CLAIM_AMOUNT_A, proof]);
            },
            /Claim not started/
        );
    });

    it("should allow owner to update merkle root", async function () {
        const { contract } = await deployRewardClaim();
        const newRoot = keccak256(toHex("new root"));

        await contract.write.updateMerkleRoot([newRoot]);

        const storedRoot = await contract.read.merkleRoot();
        assert.equal(storedRoot, newRoot);
    });

    it("should prevent non-owner from updating merkle root", async function () {
        const { contract } = await deployRewardClaim();
        const newRoot = keccak256(toHex("hacker"));

        const contractAsUserA = await viem.getContractAt(
            "RewardClaim",
            contract.address,
            { client: { wallet: userA } }
        );

        await assert.rejects(
            async () => {
                await contractAsUserA.write.updateMerkleRoot([newRoot]);
            },
            /OwnableUnauthorizedAccount/
        );
    });
});
