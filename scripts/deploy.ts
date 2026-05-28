import { ethers } from "hardhat";

async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("Deploying contracts with:", deployer.address);
  console.log("Balance:", ethers.formatEther(await ethers.provider.getBalance(deployer.address)));

  // Deploy Token A (EMBER)
  const TokenFactory = await ethers.getContractFactory("EmberToken");
  const tokenA = await TokenFactory.deploy("Ember Token", "EMBER", 1_000_000);
  await tokenA.waitForDeployment();
  console.log("Token A (EMBER) deployed to:", await tokenA.getAddress());

  // Deploy Token B (BLAZE)
  const tokenB = await TokenFactory.deploy("Blaze Token", "BLAZE", 1_000_000);
  await tokenB.waitForDeployment();
  console.log("Token B (BLAZE) deployed to:", await tokenB.getAddress());

  // Deploy AMM Pool
  const PoolFactory = await ethers.getContractFactory("EmberPool");
  const pool = await PoolFactory.deploy(await tokenA.getAddress(), await tokenB.getAddress());
  await pool.waitForDeployment();
  console.log("EmberPool deployed to:", await pool.getAddress());

  const lpTokenAddress = await pool.lpToken();
  console.log("LP Token deployed to:", lpTokenAddress);

  // Seed initial liquidity
  const initialLiquidityA = ethers.parseEther("100000");
  const initialLiquidityB = ethers.parseEther("100000");

  await tokenA.approve(await pool.getAddress(), initialLiquidityA);
  await tokenB.approve(await pool.getAddress(), initialLiquidityB);
  await pool.addLiquidity(initialLiquidityA, initialLiquidityB);
  console.log("Initial liquidity added: 100,000 EMBER + 100,000 BLAZE");

  // Log summary
  const [resA, resB] = await pool.getReserves();
  console.log("\n--- Deployment Summary ---");
  console.log("Token A:", await tokenA.getAddress());
  console.log("Token B:", await tokenB.getAddress());
  console.log("Pool:", await pool.getAddress());
  console.log("LP Token:", lpTokenAddress);
  console.log("Reserves:", ethers.formatEther(resA), "EMBER /", ethers.formatEther(resB), "BLAZE");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
