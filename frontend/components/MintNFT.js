import { useState } from 'react';
import { useContractWrite, useWaitForTransaction } from 'wagmi';
import { CONTRACT_ADDRESS, ABI } from '../utils/contract';

export default function MintNFT() {
  const [qty, setQty] = useState(1);

  const { write, data } = useContractWrite({
    address: CONTRACT_ADDRESS,
    abi: ABI,
    functionName: 'mint',
    args: [qty],
    value: BigInt(qty) * BigInt(10000000000000000n) // example price
  });

  const { isLoading, isSuccess } = useWaitForTransaction({
    hash: data?.hash
  });

  return (
    <div>
      <input
        type="number"
        value={qty}
        min="1"
        onChange={(e) => setQty(e.target.value)}
      />

      <button onClick={() => write()}>
        Mint
      </button>

      {isLoading && <p>⏳ Transaction Pending...</p>}
      {isSuccess && <p>✅ Mint Successful!</p>}
    </div>
  );
}
