// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";

/// @title LPToken - Liquidity Provider token minted/burned by the AMM pool
contract LPToken is ERC20 {
    address public pool;

    modifier onlyPool() {
        require(msg.sender == pool, "LPToken: caller is not the pool");
        _;
    }

    constructor() ERC20("Ember LP Token", "EMBER-LP") {
        pool = msg.sender;
    }

    function mint(address to, uint256 amount) external onlyPool {
        _mint(to, amount);
    }

    function burn(address from, uint256 amount) external onlyPool {
        _burn(from, amount);
    }
}
