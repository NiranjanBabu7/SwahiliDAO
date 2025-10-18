const hre = require("hardhat");

async function main() {
  const TokenizedAsset = await hre.ethers.getContractFactory("TokenizedAsset");
  const token = await TokenizedAsset.deploy();
  await token.deployed();
  console.log("TokenizedAsset deployed to:", token.address);

  const SwahiliDAO = await hre.ethers.getContractFactory("SwahiliDAO");
  const dao = await SwahiliDAO.deploy(token.address);
  await dao.deployed();
  console.log("SwahiliDAO deployed to:", dao.address);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
