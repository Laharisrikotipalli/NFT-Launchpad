import { useContractRead } from 'wagmi';
import { CONTRACT_ADDRESS, ABI } from '../utils/contract';

export default function SaleStatus() {
  const { data: totalSupply } = useContractRead({
    address: CONTRACT_ADDRESS,
    abi: ABI,
    functionName: 'totalSupply'
  });

  const { data: status } = useContractRead({
    address: CONTRACT_ADDRESS,
    abi: ABI,
    functionName: 'saleStatus'
  });

  const statusText = ["Allowlist", "Public", "Sold Out"];

  return (
    <div>
      <p>Sale Status: {statusText[Number(status)]}</p>
      <p>Minted: {totalSupply?.toString()}</p>
    </div>
  );
}
