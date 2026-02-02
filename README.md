# NFT Launchpad 

A full-stack Web3 NFT Launchpad built using Solidity, Hardhat, and Next.js.

---

## Tech Stack
- Solidity (ERC721, ERC2981)
- Hardhat
- OpenZeppelin
- Merkle Tree (Allowlist)
- Next.js
- Ethers.js
- MetaMask
- Docker & Docker Compose

---

##  Features
- ERC-721 NFT minting
- Royalty support (ERC-2981)
- Allowlist mint using Merkle Proof
- Public minting
- Owner-controlled sale states
- Wallet connection
- Local Hardhat blockchain
- Fully containerized setup

---

##  Project Structure
contracts/ → Smart contracts & Hardhat
frontend/ → Next.js DApp
scripts/ → Deploy & Merkle scripts


---

##  Setup Instructions

### 1️⃣ Install dependencies
```bash
cd contracts
npm install
```
```
cd ../frontend
npm install
```
2️⃣ Start Hardhat Node
```
npx hardhat node
```
3️⃣ Deploy Contract
```
npx hardhat run scripts/deploy.js --network localhost
```
Copy deployed contract address.

4️⃣ Update Frontend Env

Create .env.local in frontend/
```
NEXT_PUBLIC_CONTRACT_ADDRESS=0xYourContractAddress
```
5️⃣ Run Frontend
```
npm run dev
```

Open:
```
http://localhost:3000
```
 Allowlist (Merkle)
```
node scripts/generate-merkle.js
```
---
### Docker (Optional)
```
docker-compose up --build
```
---
##  Security

Private keys stored in .env

.gitignore prevents secret leaks
