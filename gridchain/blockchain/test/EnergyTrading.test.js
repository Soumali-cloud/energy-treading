const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("GridChain Smart Contracts", function () {
  let energyTrading;
  let energyToken;
  let owner;
  let buyer;

  before(async function () {
    // Get signers
    [owner, buyer] = await ethers.getSigners();

    // Deploy EnergyTrading
    const EnergyTrading = await ethers.getContractFactory("EnergyTrading");
    energyTrading = await EnergyTrading.deploy();
    await energyTrading.waitForDeployment();

    // Deploy EnergyToken
    const EnergyToken = await ethers.getContractFactory("EnergyToken");
    energyToken = await EnergyToken.deploy();
    await energyToken.waitForDeployment();
  });

  describe("User Registration", function () {
    it("Should register a new user", async function () {
      await energyTrading.registerUser("TestUser");
      const user = await energyTrading.getUser(owner.address);
      expect(user.isActive).to.be.true;
      expect(user.username).to.equal("TestUser");
    });

    it("Should prevent duplicate registration", async function () {
      await energyTrading.registerUser("TestUser2");
      await expect(
        energyTrading.registerUser("TestUser3")
      ).to.be.revertedWith("User already registered");
    });
  });

  describe("Energy Transactions", function () {
    it("Should create a transaction", async function () {
      // Register users
      await energyTrading.registerUser("Seller");
      await energyTrading
        .connect(buyer)
        .registerUser("Buyer");

      // Deposit energy tokens
      await energyTrading.depositEnergyTokens(100);

      // Create transaction
      const txn = await energyTrading.createTransaction(
        buyer.address,
        50,
        2
      );

      expect(txn).to.emit(energyTrading, "TransactionCreated");
    });
  });

  describe("Auctions", function () {
    it("Should create an auction", async function () {
      // Deposit energy
      await energyTrading.depositEnergyTokens(200);

      // Create auction
      const txn = await energyTrading.createAuction(
        100,
        1,
        3600
      );

      expect(txn).to.emit(energyTrading, "AuctionCreated");
    });

    it("Should place a bid", async function () {
      const auctionId = 1;
      await energyTrading.placeBid(auctionId, 2);
      const auction = await energyTrading.getAuction(auctionId);
      expect(auction.currentPrice).to.equal(2);
    });
  });

  describe("Energy Token", function () {
    it("Should mint tokens", async function () {
      const initialBalance = await energyToken.balanceOf(owner.address);
      await energyToken.mint(owner.address, 1000);
      const newBalance = await energyToken.balanceOf(owner.address);
      expect(newBalance).to.equal(initialBalance + 1000n);
    });

    it("Should transfer tokens", async function () {
      await energyToken.transfer(buyer.address, 100);
      const balance = await energyToken.balanceOf(buyer.address);
      expect(balance).to.equal(100);
    });
  });
});
