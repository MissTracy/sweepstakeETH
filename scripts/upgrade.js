const { ethers, upgrades } = require("hardhat");

async function main() {
  const RewardPool = await ethers.getContractFactory("EthRewardPool");
  const proxyAddress = "0xfDDaB08150C791e149e35219cbA25780A7fE3C50";

  const upgraded = await upgrades.upgradeProxy(proxyAddress, RewardPool);
  console.log("EthRewardPool upgraded at:", await upgraded.getAddress());
}

main().catch(console.error);
