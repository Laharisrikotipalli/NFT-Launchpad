require("dotenv").config();
const axios = require("axios");
const FormData = require("form-data");
const fs = require("fs");
const path = require("path");

const PINATA_URL = "https://api.pinata.cloud/pinning/pinFileToIPFS";

// ---- SAFETY CHECK (VERY IMPORTANT) ----
if (!process.env.PINATA_API_KEY || !process.env.PINATA_SECRET_API_KEY) {
  console.error("❌ Pinata API keys not found.");
  console.error("Make sure .env file exists in /contracts folder");
  process.exit(1);
}

async function uploadImages() {
  const imagesPath = path.join(__dirname, "..", "assets", "images");

  if (!fs.existsSync(imagesPath)) {
    console.error("❌ assets/images folder not found");
    process.exit(1);
  }

  const files = fs.readdirSync(imagesPath);
  if (files.length === 0) {
    console.error("❌ No images found in assets/images");
    process.exit(1);
  }

  const data = new FormData();

  for (const file of files) {
    const filePath = path.join(imagesPath, file);
    data.append("file", fs.createReadStream(filePath), {
      filepath: `images/${file}` // IMPORTANT for folder upload
    });
  }

  console.log("🔑 Using Pinata API Key:", process.env.PINATA_API_KEY.slice(0, 8) + "****");

  try {
    const res = await axios.post(PINATA_URL, data, {
      maxBodyLength: Infinity,
      headers: {
        ...data.getHeaders(),
        pinata_api_key: process.env.PINATA_API_KEY,
        pinata_secret_api_key: process.env.PINATA_SECRET_API_KEY
      }
    });

    console.log("\n✅ IMAGE FOLDER UPLOADED TO IPFS");
    console.log("📦 Folder CID:", res.data.IpfsHash);
    console.log("\n🌐 Base Image URI:");
    console.log(`https://gateway.pinata.cloud/ipfs/${res.data.IpfsHash}/images/`);
  } catch (err) {
    console.error("\n❌ Upload failed");
    if (err.response) {
      console.error("Status:", err.response.status);
      console.error("Message:", err.response.data);
    } else {
      console.error(err.message);
    }
  }
}

uploadImages();
