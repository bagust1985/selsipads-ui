// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/Ownable.sol";

contract SystemTreasury is Ownable {
    uint256 public treasuryBalance;
    uint256 public baseRewardBalance;
    uint256 public communityRewardBalance;

    uint256 public treasuryRatio;        // e.g. 120 = 1.2%
    uint256 public baseRewardRatio;      // e.g. 50  = 0.5%
    uint256 public communityRewardRatio; // e.g. 30  = 0.3%

    uint256 constant RATIO_DENOMINATOR = 1000;

    event FeeReceived(uint256 amount);
    event AllocationUpdated(
        uint256 treasuryRatio,
        uint256 baseRewardRatio,
        uint256 communityRewardRatio
    );

    constructor(
        uint256 _treasuryRatio,
        uint256 _baseRewardRatio,
        uint256 _communityRewardRatio
    ) Ownable(msg.sender) {
        require(
            _treasuryRatio + _baseRewardRatio + _communityRewardRatio == RATIO_DENOMINATOR,
            "Invalid ratio"
        );
        treasuryRatio = _treasuryRatio;
        baseRewardRatio = _baseRewardRatio;
        communityRewardRatio = _communityRewardRatio;
    }

    receive() external payable {
        _allocate(msg.value);
    }

    function _allocate(uint256 amount) internal {
        treasuryBalance += (amount * treasuryRatio) / RATIO_DENOMINATOR;
        baseRewardBalance += (amount * baseRewardRatio) / RATIO_DENOMINATOR;
        communityRewardBalance += (amount * communityRewardRatio) / RATIO_DENOMINATOR;

        emit FeeReceived(amount);
    }

    function updateAllocation(
        uint256 _treasuryRatio,
        uint256 _baseRewardRatio,
        uint256 _communityRewardRatio
    ) external onlyOwner {
        require(
            _treasuryRatio + _baseRewardRatio + _communityRewardRatio == RATIO_DENOMINATOR,
            "Invalid ratio"
        );
        treasuryRatio = _treasuryRatio;
        baseRewardRatio = _baseRewardRatio;
        communityRewardRatio = _communityRewardRatio;

        emit AllocationUpdated(_treasuryRatio, _baseRewardRatio, _communityRewardRatio);
    }
}
