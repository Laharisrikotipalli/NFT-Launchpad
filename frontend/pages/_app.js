import "../styles/globals.css";
import { WagmiProvider, createConfig, http } from "wagmi";
import { hardhat } from "wagmi/chains";

const config = createConfig({
  chains: [hardhat],
  transports: {
    [hardhat.id]: http("http://localhost:8545"),
  },
});

export default function App({ Component, pageProps }) {
  return (
    <WagmiProvider config={config}>
      <Component {...pageProps} />
    </WagmiProvider>
  );
}
