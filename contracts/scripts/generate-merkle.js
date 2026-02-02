const fs = require("fs");
const path = require("path");
const keccak256 = require("keccak256");
const { MerkleTree } = require("merkletreejs");

// Load allowlist
const allowlistPath = path.join(__dirname, "../../allowlist.json");
const addresses = JSON.parse(fs.readFileSync(allowlistPath));

// Create leaf nodes
const leaves = addresses.map(addr =>
  keccak256(addr.toLowerCase())
);

// Create Merkle Tree
const tree = new MerkleTree(leaves, keccak256, {
  sortPairs: true
});

// Output Merkle Root
const root = tree.getHexRoot();

console.log("✅ Merkle Root:");
console.log(root);

// Example proof for FIRST address
const proof = tree.getHexProof(keccak256(addresses[0].toLowerCase()));
console.log("\n✅ Proof for first address:");
console.log(proof);
