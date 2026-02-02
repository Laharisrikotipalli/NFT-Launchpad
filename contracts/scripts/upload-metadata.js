require("dotenv").config();
const axios = require("axios");
const FormData = require("form-data");
const fs = require("fs");
const path = require("path");

const PINATA_URL = "https://api.pinata.cloud/pinning/pinFileToIPFS";

// 🔴 CHANGE THIS to your IMAGE FOLDER CID
const IMAGE_BASE_URI =
  "ipfs://QmPmamp75nBFGj2rrimReNgC6hsEdXtFDhGMQqjmpsxpkH/images";

async function createMetadata() {
  const metadataDir = path.join(__dirname, "../assets/metadata");

  if (!fs.existsSync(metadataDir)) {
    fs.mkdirSync(metadataDir, { recursive: true });
  }

  const metadata = {
    name: "My First NFT",
    description: "Single NFT created using Pinata + Hardhat",
    image: `${IMAGE_BASE_URI}/1.png`,
    attributes: [
      {
        trait_type: "Edition",
        value: "1 of 1"
      }
    ]
  };

  fs.writeFileSync(
    path.join(metadataDir, "1.json"),
    JSON.stringify(metadata, null, 2)
  );

  console.log("✅ Metadata file created: assets/metadata/1.json");
}

async function uploadMetadata() {
  const data = new FormData();
  data.append(
    "file",
    fs.createReadStream("assets/metadata/1.json")
  );

  const res = await axios.post(PINATA_URL, data, {
    maxBodyLength: "Infinity",
    headers: {
      ...data.getHeaders(),
      pinata_api_key: process.env.PINATA_API_KEY,
      pinata_secret_api_key: process.env.PINATA_SECRET_API_KEY
    }
  });

  console.log("\n✅ METADATA UPLOADED TO IPFS");
  console.log("📦 Metadata CID:", res.data.IpfsHash);
  console.log(
    "\n🔗 Token URI to use in contract:\n",
    `ipfs://${res.data.IpfsHash}`
  );
}

(async () => {
  await createMetadata();
  await uploadMetadata();
})();
