const hre = require("hardhat");

async function main() {
  const NFT = await hre.ethers.getContractFactory("NFTLaunchpad");

  const nft = await NFT.deploy(
    "NFT Launchpad",
    "NFTL",
    10000,
    hre.ethers.parseEther("0.01")
  );

  await nft.waitForDeployment();

  console.log("NFTLaunchpad deployed to:", await nft.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
