import { ethers } from "ethers";
import abiJson from "../abis/NFTLaunchpad.json";

export const CONTRACT_ADDRESS =
  "0x5FbDB2315678afecb367f032d93F642f64180aa3"; 

export function getProvider() {
  return new ethers.BrowserProvider(window.ethereum);
}

export async function getReadContract() {
  const provider = getProvider();
  return new ethers.Contract(
    CONTRACT_ADDRESS,
    abiJson.abi,
    provider
  );
}

export async function getWriteContract() {
  const provider = getProvider();
  const signer = await provider.getSigner();
  return new ethers.Contract(
    CONTRACT_ADDRESS,
    abiJson.abi,
    signer
  );
}
