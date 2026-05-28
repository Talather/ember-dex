import { expect } from "chai";
import { ethers } from "hardhat";
import { EmberToken, EmberPool } from "../typechain-types";

describe("EmberPool AMM", function () {
  let tokenA: EmberToken;
  let tokenB: EmberToken;
  let pool: EmberPool;
  let deployer: any;
  let user: any;

  const INITIAL_SUPPLY = ethers.parseEther("1000000");
  const LIQUIDITY_AMOUNT = ethers.parseEther("10000");

  beforeEach(async () => {
    [deployer, user] = await ethers.getSigners();

    const TokenFactory = await ethers.getContractFactory("EmberToken");
    tokenA = await TokenFactory.deploy("Ember Token", "EMBER", 1_000_000);
    tokenB = await TokenFactory.deploy("Blaze Token", "BLAZE", 1_000_000);

    const PoolFactory = await ethers.getContractFactory("EmberPool");
    pool = await PoolFactory.deploy(await tokenA.getAddress(), await tokenB.getAddress());

    // Transfer tokens to user for testing
    await tokenA.transfer(user.address, ethers.parseEther("100000"));
    await tokenB.transfer(user.address, ethers.parseEther("100000"));
  });

  describe("Add Liquidity", () => {
    it("should add initial liquidity and mint LP tokens", async () => {
      await tokenA.approve(await pool.getAddress(), LIQUIDITY_AMOUNT);
      await tokenB.approve(await pool.getAddress(), LIQUIDITY_AMOUNT);

      await expect(pool.addLiquidity(LIQUIDITY_AMOUNT, LIQUIDITY_AMOUNT))
        .to.emit(pool, "LiquidityAdded");

      const [resA, resB] = await pool.getReserves();
      expect(resA).to.equal(LIQUIDITY_AMOUNT);
      expect(resB).to.equal(LIQUIDITY_AMOUNT);
    });

    it("should reject zero amounts", async () => {
      await expect(pool.addLiquidity(0, LIQUIDITY_AMOUNT))
        .to.be.revertedWith("EmberPool: zero amount");
    });
  });

  describe("Swap", () => {
    beforeEach(async () => {
      await tokenA.approve(await pool.getAddress(), LIQUIDITY_AMOUNT);
      await tokenB.approve(await pool.getAddress(), LIQUIDITY_AMOUNT);
      await pool.addLiquidity(LIQUIDITY_AMOUNT, LIQUIDITY_AMOUNT);
    });

    it("should swap token A for token B", async () => {
      const swapAmount = ethers.parseEther("100");
      await tokenA.connect(user).approve(await pool.getAddress(), swapAmount);

      const balBefore = await tokenB.balanceOf(user.address);
      await pool.connect(user).swap(await tokenA.getAddress(), swapAmount);
      const balAfter = await tokenB.balanceOf(user.address);

      expect(balAfter).to.be.gt(balBefore);
    });

    it("should apply 0.3% fee on swaps", async () => {
      const swapAmount = ethers.parseEther("1000");
      const expectedOut = await pool.getAmountOut(await tokenA.getAddress(), swapAmount);

      // Without fee the output would be higher
      const reserveA = LIQUIDITY_AMOUNT;
      const reserveB = LIQUIDITY_AMOUNT;
      const noFeeOut = (swapAmount * reserveB) / (reserveA + swapAmount);

      expect(expectedOut).to.be.lt(noFeeOut);
    });

    it("should reject swaps with invalid token", async () => {
      await expect(pool.connect(user).swap(user.address, ethers.parseEther("1")))
        .to.be.revertedWith("EmberPool: invalid token");
    });
  });

  describe("Remove Liquidity", () => {
    beforeEach(async () => {
      await tokenA.approve(await pool.getAddress(), LIQUIDITY_AMOUNT);
      await tokenB.approve(await pool.getAddress(), LIQUIDITY_AMOUNT);
      await pool.addLiquidity(LIQUIDITY_AMOUNT, LIQUIDITY_AMOUNT);
    });

    it("should remove liquidity and return tokens", async () => {
      const lpToken = await ethers.getContractAt("LPToken", await pool.lpToken());
      const lpBalance = await lpToken.balanceOf(deployer.address);

      const halfLP = lpBalance / 2n;
      await pool.removeLiquidity(halfLP);

      const [resA, resB] = await pool.getReserves();
      expect(resA).to.be.lt(LIQUIDITY_AMOUNT);
      expect(resB).to.be.lt(LIQUIDITY_AMOUNT);
    });
  });

  describe("Price Oracle", () => {
    it("should return correct price ratio", async () => {
      await tokenA.approve(await pool.getAddress(), LIQUIDITY_AMOUNT);
      await tokenB.approve(await pool.getAddress(), LIQUIDITY_AMOUNT);
      await pool.addLiquidity(LIQUIDITY_AMOUNT, LIQUIDITY_AMOUNT);

      const [priceAinB, priceBinA] = await pool.getPrice();
      expect(priceAinB).to.equal(ethers.parseEther("1"));
      expect(priceBinA).to.equal(ethers.parseEther("1"));
    });
  });
});
