// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";
import "@openzeppelin/contracts/utils/cryptography/MerkleProof.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract RewardClaim is ReentrancyGuard, Ownable {
    bytes32 public merkleRoot;
    uint256 public claimStart;
    uint256 public claimEnd;

    mapping(address => bool) public claimed;

    event Claimed(address indexed user, uint256 amount);
    event MerkleRootUpdated(bytes32 newRoot);
    event ClaimWindowUpdated(uint256 start, uint256 end);

    constructor(bytes32 _merkleRoot, uint256 _claimStart, uint256 _claimEnd) Ownable(msg.sender) {
        merkleRoot = _merkleRoot;
        claimStart = _claimStart;
        claimEnd = _claimEnd;
    }

    function claim(
        uint256 amount,
        bytes32[] calldata proof
    ) external nonReentrant {
        require(block.timestamp >= claimStart, "Claim not started");
        require(block.timestamp <= claimEnd, "Claim ended");
        require(!claimed[msg.sender], "Already claimed");

        bytes32 leaf = keccak256(abi.encodePacked(msg.sender, amount));
        require(
            MerkleProof.verify(proof, merkleRoot, leaf),
            "Invalid proof"
        );

        claimed[msg.sender] = true;
        (bool ok, ) = msg.sender.call{value: amount}("");
        require(ok, "Transfer failed");

        emit Claimed(msg.sender, amount);
    }

    function updateMerkleRoot(bytes32 _newRoot) external onlyOwner {
        merkleRoot = _newRoot;
        emit MerkleRootUpdated(_newRoot);
    }

    function updateClaimWindow(uint256 _start, uint256 _end) external onlyOwner {
        claimStart = _start;
        claimEnd = _end;
        emit ClaimWindowUpdated(_start, _end);
    }

    receive() external payable {}
}
