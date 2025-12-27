// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";
import "@openzeppelin/contracts/utils/Pausable.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/token/ERC20/IERC20.sol";

interface ISystemTreasury {
    function receive() external payable;
}

contract Fairlaunch is ReentrancyGuard, Pausable, Ownable {
    IERC20 public immutable saleToken;
    address public immutable treasury;

    uint256 public immutable basePrice; // wei per token
    uint256 public immutable slope;     // wei per token increase
    uint256 public immutable maxSupply;

    uint256 public soldSupply;

    uint256 public immutable startTime;
    uint256 public immutable endTime;

    uint256 public immutable platformFeeBps; // e.g. 200 = 2%
    uint256 constant BPS_DENOMINATOR = 10_000;

    event BuyExecuted(
        address indexed buyer,
        uint256 amountIn,
        uint256 tokensOut,
        uint256 fee
    );

    constructor(
        address _token,
        address _treasury,
        uint256 _basePrice,
        uint256 _slope,
        uint256 _maxSupply,
        uint256 _startTime,
        uint256 _endTime,
        uint256 _platformFeeBps
    ) Ownable(msg.sender) {
        require(_token != address(0), "Invalid token");
        require(_treasury != address(0), "Invalid treasury");
        require(_startTime < _endTime, "Invalid time");
        require(_platformFeeBps <= 500, "Fee too high"); // max 5%

        saleToken = IERC20(_token);
        treasury = _treasury;
        basePrice = _basePrice;
        slope = _slope;
        maxSupply = _maxSupply;
        startTime = _startTime;
        endTime = _endTime;
        platformFeeBps = _platformFeeBps;
    }

    // =======================
    // PUBLIC FUNCTIONS
    // =======================

    function buy() external payable nonReentrant whenNotPaused {
        require(block.timestamp >= startTime, "Not started");
        require(block.timestamp <= endTime, "Ended");
        require(msg.value > 0, "Zero value");

        uint256 fee = (msg.value * platformFeeBps) / BPS_DENOMINATOR;
        uint256 netAmount = msg.value - fee;

        uint256 tokensOut = _calculateTokens(netAmount);
        require(tokensOut > 0, "Zero tokens");
        require(soldSupply + tokensOut <= maxSupply, "Supply exceeded");

        // EFFECTS
        soldSupply += tokensOut;

        // INTERACTIONS
        (bool feeOk, ) = treasury.call{value: fee}("");
        require(feeOk, "Fee transfer failed");

        bool sent = saleToken.transfer(msg.sender, tokensOut);
        require(sent, "Token transfer failed");

        emit BuyExecuted(msg.sender, msg.value, tokensOut, fee);
    }

    // =======================
    // VIEW FUNCTIONS
    // =======================

    function currentPrice() public view returns (uint256) {
        return basePrice + (soldSupply * slope);
    }

    function _calculateTokens(uint256 netEth)
        internal
        view
        returns (uint256)
    {
        uint256 price = currentPrice();
        return netEth / price;
    }

    // =======================
    // ADMIN FUNCTIONS
    // =======================

    function pause() external onlyOwner {
        _pause();
    }

    function unpause() external onlyOwner {
        _unpause();
    }
}
