import { useEffect, useState } from "react";
import { getReadContract } from "../lib/contract";

export default function Home() {
  // ✅ ALL hooks FIRST
  const [mounted, setMounted] = useState(false);
  const [minted, setMinted] = useState(0);
  const [maxSupply, setMaxSupply] = useState(0);

  // ✅ mount check
  useEffect(() => {
    setMounted(true);
  }, []);

  // ✅ data load
  useEffect(() => {
    if (!mounted) return;

    async function loadData() {
      const contract = await getReadContract();
      setMinted(Number(await contract.totalMinted()));
      setMaxSupply(Number(await contract.maxSupply()));
    }

    loadData();
  }, [mounted]);

  // ✅ ONLY return AFTER hooks
  if (!mounted) return null;

  return (
    <div>
      <h1>NFT Launchpad</h1>
      <p>Minted: {minted} / {maxSupply}</p>
    </div>
  );
}
