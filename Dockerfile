# Base image
FROM node:18-alpine AS base
WORKDIR /app

# ---------------- HARDHAT ----------------
FROM base AS contracts
WORKDIR /app/contracts
COPY contracts/package*.json ./
RUN npm install
COPY contracts .
EXPOSE 8545
CMD ["npx", "hardhat", "node"]

# ---------------- FRONTEND ----------------
FROM base AS frontend
WORKDIR /app/frontend
COPY frontend/package*.json ./
RUN npm install
COPY frontend .
EXPOSE 3000
CMD ["npm", "run", "dev"]
