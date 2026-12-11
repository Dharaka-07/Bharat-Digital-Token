
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

// Import OpenZeppelin contracts
import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Burnable.sol";
import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Pausable.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract BharatDigitalToken is
    ERC20,
    ERC20Burnable,
    ERC20Pausable,
    Ownable
{
    // Maximum supply: 10 million BDT
    uint256 public constant MAX_SUPPLY = 10_000_000 * 10 ** 18;

    // Treasury wallet address
    address public immutable treasury;

    // Constructor
    constructor(address treasuryWallet)
        ERC20("Bharat Digital Token", "BDT")
        Ownable(msg.sender)
    {
        require(treasuryWallet != address(0), "Invalid treasury address");
        require(treasuryWallet != msg.sender, "Treasury must be separate");

        treasury = treasuryWallet;

        // Initial distribution
        _mint(msg.sender, 600_000 * 10 ** decimals());
        _mint(treasuryWallet, 400_000 * 10 ** decimals());
    }

    // Admin-only minting
    function mint(address to, uint256 amount) external onlyOwner {
        require(
            totalSupply() + amount <= MAX_SUPPLY,
            "Maximum supply exceeded"
        );

        _mint(to, amount);
    }

    // Admin pauses token operations
    function pause() external onlyOwner {
        _pause();
    }

    // Admin resumes token operations
    function unpause() external onlyOwner {
        _unpause();
    }

    // Calculate circulating supply
    function circulatingSupply() external view returns (uint256) {
        return totalSupply() - balanceOf(treasury);
    }

    // Resolve multiple inheritance for ERC20 and ERC20Pausable
    function _update(
        address from,
        address to,
        uint256 value
    )
        internal
        override(ERC20, ERC20Pausable)
    {
        super._update(from, to, value);
    }

}
