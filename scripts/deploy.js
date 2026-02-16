const { ethers, upgrades } = require("hardhat");

async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("Deploying contracts with:", deployer.address);

  const RewardPool = await ethers.getContractFactory("EthRewardPool");

  const pool = await upgrades.deployProxy(
    RewardPool,
    [
      deployer.address,
      "0x8103B0A8a00Be2DdC778e5E3E99f2175baAD43C1", // VRF Coordinator (Sepolia)
      "0x474e34a077df58807dbe9c96d3c009b23b3c6d0c7d6a3e109b9b8f0c6f3b1f0d", // keyHash
      12579, // subscriptionId (uint64)
      200_000, // callbackGasLimit (uint32)
    ],
    { initializer: "initialize" },
  );

  await pool.waitForDeployment();
  console.log("EthRewardPool (proxy) deployed to:", await pool.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
