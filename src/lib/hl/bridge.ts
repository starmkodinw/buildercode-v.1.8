import { ethers } from "ethers";

// Contract addresses
export const HL_BRIDGE_ADDRESS = "0x2Df1c51E09aECF9cacB7bc98cB1742757f163dF7";
export const ARBITRUM_USDC_ADDRESS =
  "0xaf88d065e77c8cC2239327C5EDb3A432268e5831";

const BASE_URL = process.env.NEXT_PUBLIC_HL_API_URL!;

const getMetaMaskProvider = () => {
  const eth = window.ethereum as any;
  if (!eth) throw new Error("ไม่พบ wallet extension");
  if (eth.providers?.length) {
    const mm = eth.providers.find((p: any) => p.isMetaMask && !p.isPhantom);
    if (mm) return mm;
  }
  if (eth.isMetaMask && !eth.isPhantom) return eth;
  throw new Error("ไม่พบ MetaMask");
};

async function switchToArbitrum(mmProvider: any) {
  try {
    await mmProvider.request({
      method: "wallet_switchEthereumChain",
      params: [{ chainId: "0xa4b1" }],
    });
  } catch (e: any) {
    if (e.code === 4902) {
      await mmProvider.request({
        method: "wallet_addEthereumChain",
        params: [
          {
            chainId: "0xa4b1",
            chainName: "Arbitrum One",
            nativeCurrency: { name: "ETH", symbol: "ETH", decimals: 18 },
            rpcUrls: ["https://arb1.arbitrum.io/rpc"],
            blockExplorerUrls: ["https://arbiscan.io"],
          },
        ],
      });
    } else {
      throw new Error("กรุณาสลับ network ไป Arbitrum ใน MetaMask");
    }
  }
}

// ─── Deposit ──────────────────────────────────────────────
// แค่ transfer USDC ไปที่ bridge contract โดยตรง
export async function depositUSDC(
  amount: number, // หน่วย USDC เช่น 10.5
): Promise<string> {
  if (amount < 5) throw new Error("ฝากขั้นต่ำ 5 USDC");

  const mmProvider = getMetaMaskProvider();
  await switchToArbitrum(mmProvider);

  const provider = new ethers.BrowserProvider(mmProvider);
  const signer = await provider.getSigner();

  // USDC มี 6 decimals
  const amountInUnits = ethers.parseUnits(amount.toFixed(6), 6);

  // ERC20 transfer ไปที่ bridge
  const usdcAbi = [
    "function transfer(address to, uint256 amount) returns (bool)",
  ];
  const usdc = new ethers.Contract(ARBITRUM_USDC_ADDRESS, usdcAbi, signer);

  const tx = await usdc.transfer(HL_BRIDGE_ADDRESS, amountInUnits);
  await tx.wait();

  return tx.hash;
}

// ─── Withdraw ─────────────────────────────────────────────
// Sign withdraw3 action ผ่าน HL API — ไม่ต้องทำ on-chain transaction
export async function withdrawUSDC(
  amount: number,
  destinationAddress: string,
): Promise<void> {
  // Withdraw ต้องใช้ main wallet sign เท่านั้น
  const mmProvider = getMetaMaskProvider();
  await switchToArbitrum(mmProvider);

  const provider = new ethers.BrowserProvider(mmProvider);
  const signer = await provider.getSigner();

  const nonce = Date.now();

  const domain = {
    name: "HyperliquidSignTransaction",
    version: "1",
    chainId: 42161, // ← Arbitrum Mainnet (0xa4b1) ไม่ใช่ testnet
    verifyingContract:
      "0x0000000000000000000000000000000000000000" as `0x${string}`,
  };

  const types = {
    "HyperliquidTransaction:Withdraw": [
      { name: "hyperliquidChain", type: "string" },
      { name: "destination", type: "string" },
      { name: "amount", type: "string" },
      { name: "time", type: "uint64" },
    ],
  };

  const value = {
    hyperliquidChain: "Mainnet",
    destination: destinationAddress.toLowerCase(),
    amount: amount.toFixed(6),
    time: nonce,
  };

  // Main wallet sign — เหมือน ApproveBuilderFee
  const signature = await signer.signTypedData(domain, types, value);
  const sig = ethers.Signature.from(signature);

  const action = {
    type: "withdraw3",
    hyperliquidChain: "Mainnet",
    signatureChainId: "0xa4b1", // ← Arbitrum Mainnet
    destination: destinationAddress.toLowerCase(),
    amount: amount.toFixed(6),
    time: nonce,
  };

  const res = await fetch(`${process.env.NEXT_PUBLIC_HL_API_URL}/exchange`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      action,
      nonce,
      signature: { r: sig.r, s: sig.s, v: sig.v },
    }),
  });

  const data = await res.json();
  if (data.status !== "ok") {
    throw new Error(`Withdraw failed: ${JSON.stringify(data)}`);
  }
}

// ─── USDC Balance บน Arbitrum ─────────────────────────────
export async function getArbitrumUSDCBalance(address: string): Promise<number> {
  const mmProvider = getMetaMaskProvider();
  const provider = new ethers.BrowserProvider(mmProvider);
  const usdcAbi = ["function balanceOf(address) view returns (uint256)"];
  const usdc = new ethers.Contract(ARBITRUM_USDC_ADDRESS, usdcAbi, provider);
  const balance = await usdc.balanceOf(address);
  return Number(ethers.formatUnits(balance, 6));
}
