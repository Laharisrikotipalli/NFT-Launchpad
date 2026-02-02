const fs = require("fs");
const path = require("path");

const IMAGE_BASE_URI =
  "ipfs://QmPmamp75nBFGj2rrimReNgC6hsEdXtFDhGMQqjmpsxpkH/images";

const TOTAL_NFTS = 5; // change if you have more

const metadataDir = path.join(__dirname, "../assets/metadata");

if (!fs.existsSync(metadataDir)) {
  fs.mkdirSync(metadataDir, { recursive: true });
}

for (let i = 1; i <= TOTAL_NFTS; i++) {
  const metadata = {
    name: `NFT #${i}`,
    description: "NFT from my launchpad",
    image: `${IMAGE_BASE_URI}/${i}.png`
  };

  fs.writeFileSync(
    `${metadataDir}/${i}.json`,
    JSON.stringify(metadata, null, 2)
  );
}

console.log("✅ Metadata files generated successfully");
