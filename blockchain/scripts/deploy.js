const hre = require("hardhat");

/**
 * Deploy GridChain Smart Contracts
 */
async function main() {
  console.log("🚀 Deploying GridChain Smart Contracts...\n");

  // Get deployer account
  const [deployer] = await hre.ethers.getSigners();
  console.log(`📝 Deploying contracts from: ${deployer.address}\n`);

  // Deploy EnergyTrading Contract
  console.log("📦 Deploying EnergyTrading Contract...");
  const EnergyTrading = await hre.ethers.getContractFactory("EnergyTrading");
  const energyTrading = await EnergyTrading.deploy();
  await energyTrading.waitForDeployment();
  const tradingAddress = await energyTrading.getAddress();
  console.log(`✓ EnergyTrading deployed to: ${tradingAddress}\n`);

  // Deploy EnergyToken Contract
  console.log("📦 Deploying EnergyToken Contract...");
  const EnergyToken = await hre.ethers.getContractFactory("EnergyToken");
  const energyToken = await EnergyToken.deploy();
  await energyToken.waitForDeployment();
  const tokenAddress = await energyToken.getAddress();
  console.log(`✓ EnergyToken deployed to: ${tokenAddress}\n`);

  // Initialize
  console.log("⚙️  Initializing contracts...");

  // Register demo user
  const tx1 = await energyTrading.registerUser("DemoUser1");
  await tx1.wait();
  console.log("✓ Demo user registered");

  // Mint energy tokens
  const tx2 = await energyToken.mint(deployer.address, hre.ethers.parseEther("1000"));
  await tx2.wait();
  console.log("✓ Energy tokens minted");

  console.log("\n" + "=".repeat(50));
  console.log("✅ DEPLOYMENT SUCCESSFUL!");
  console.log("=".repeat(50));
  console.log("\n📋 Contract Addresses:");
  console.log(`   EnergyTrading: ${tradingAddress}`);
  console.log(`   EnergyToken:   ${tokenAddress}`);

  // Save addresses
  const fs = require("fs");
  const addresses = {
    energyTrading: tradingAddress,
    energyToken: tokenAddress,
    deployer: deployer.address,
    network: hre.network.name,
    timestamp: new Date().toISOString(),
  };

  fs.writeFileSync(
    "./deployment-addresses.json",
    JSON.stringify(addresses, null, 2)
  );

  console.log("\n💾 Contract addresses saved to deployment-addresses.json");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
