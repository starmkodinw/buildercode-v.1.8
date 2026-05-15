import { createConfig, http } from "wagmi";
import { arbitrum } from "wagmi/chains";
import { injected } from "wagmi/connectors";

export const wagmiConfig = createConfig({
  chains: [arbitrum],
  connectors: [
    injected({
      target: "metaMask",  // บอกว่าต้องการ MetaMask โดยเฉพาะ
    }),
    injected(),  // fallback wallet อื่นๆ
  ],
  transports: {
    [arbitrum.id]: http(),
  },
  ssr: true,
});