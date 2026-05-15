import { createL1ActionHash } from "@nktkas/hyperliquid/signing";
import { ethers } from "ethers";
import { BUILDER } from "./builder";

const BASE_URL = process.env.NEXT_PUBLIC_HL_API_UI_URL!;

export interface PlaceOrderParams {
  asset: number;
  szDecimals: number;
  maxDecimals: number;
  isBuy: boolean;
  sz: number;
  limitPx: number;
  isMarket: boolean;
  reduceOnly?: boolean;
}

export interface OrderResult {
  status: "ok" | "err";
  response?: unknown;
  error?: string;
}

// ─── Helpers ───────────────────────────────────────────────

export async function getAssetInfo(
  coin: string,
): Promise<{ index: number; szDecimals: number; maxDecimals: number }> {
  // ── HIP-3: "dex:ticker" เช่น "xyz:GOLD" ──
  if (coin.includes(":")) {
    const [dexName, ticker] = coin.split(":");

    // ดึง meta ของ dex นั้น + perpDexs พร้อมกัน
    const [dexCtxRes, perpDexs] = await Promise.all([
      fetch(`${BASE_URL}/info`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "metaAndAssetCtxs", dex: dexName }),
      }).then((r) => r.json()),
      fetch(`${BASE_URL}/info`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "perpDexs" }),
      }).then((r) => r.json()),
    ]);

    const dexMeta: any[] = dexCtxRes?.[0]?.universe ?? [];
    const dexCtxs: any[] = dexCtxRes?.[1] ?? [];

    // หา asset index ใน dex
    const assetIndex = dexMeta.findIndex(
      (a: any) => a.name === ticker || a.name === coin,
    );
    if (assetIndex === -1)
      throw new Error(`Asset ${coin} not found in dex ${dexName}`);

    // หา dex index จาก perpDexs เพื่อคำนวณ HIP-3 asset ID
    const dexIndex = perpDexs.findIndex(
      (d: any) => d?.name?.toLowerCase() === dexName.toLowerCase(),
    );
    if (dexIndex === -1) throw new Error(`Dex ${dexName} not found`);

    // HIP-3 asset ID = 100000 + perp_dex_index * 10000 + index_in_dex
    const hip3Index = 100000 + dexIndex * 10000 + assetIndex;
    const assetMeta = dexMeta[assetIndex];

    // คำนวณ maxDecimals จาก markPx จริงๆ
    const markPx = dexCtxs[assetIndex]?.markPx ?? "1";
    const priceStr = parseFloat(markPx.toString()).toString(); // "70661.0" → "70661"
    const maxDecimals = priceStr.includes(".")
      ? priceStr.split(".")[1].length
      : 0;

    return {
      index: hip3Index,
      szDecimals: assetMeta.szDecimals,
      maxDecimals,
    };
  }

  // ── regular perp ── (เหมือนของเดิม 100%)
  const res = await fetch(`${BASE_URL}/info`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ type: "metaAndAssetCtxs" }),
  });
  const [meta, ctxs] = await res.json();
  const idx = meta.universe.findIndex((a: { name: string }) => a.name === coin);
  if (idx === -1) throw new Error(`Asset ${coin} not found`);

  // คำนวณ maxDecimals จาก markPx จริงๆ ไม่ใช่จาก field ที่อาจ undefined
  const markPx = ctxs[idx]?.markPx ?? "1";
  console.log("BTC markPx:", ctxs[idx]?.markPx);
  const priceStr = parseFloat(markPx.toString()).toString(); // "70661.0" → "70661"
  const maxDecimals = priceStr.includes(".")
    ? priceStr.split(".")[1].length
    : 0;

  return {
    index: idx,
    szDecimals: meta.universe[idx].szDecimals,
    maxDecimals,
  };
}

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

async function hlExchange(payload: object): Promise<unknown> {
  const res = await fetch(`${BASE_URL}/exchange`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const text = await res.text();
  try {
    return JSON.parse(text);
  } catch {
    throw new Error(text);
  }
}

// ─── Agent Wallet ──────────────────────────────────────────

const agentKey = (address: string) => `hl_agent_${address.toLowerCase()}`;

export function getAgentWallet(userAddress: string): ethers.Wallet | null {
  if (typeof window === "undefined") return null;
  const pk = localStorage.getItem(agentKey(userAddress));
  if (!pk) return null;
  return new ethers.Wallet(pk);
}

export function isTradingEnabled(userAddress: string): boolean {
  if (typeof window === "undefined") return false;
  return !!localStorage.getItem(agentKey(userAddress));
}

export function revokeAgent(userAddress: string): void {
  localStorage.removeItem(agentKey(userAddress));
}

// ─── Setup Trading ─────────────────────────────────────────

export async function setupTrading(userAddress: string): Promise<void> {
  const mmProvider = getMetaMaskProvider();
  await switchToArbitrum(mmProvider);

  const provider = new ethers.BrowserProvider(mmProvider);
  const signer = await provider.getSigner();

  const agentWallet = ethers.Wallet.createRandom();
  const nonce = Date.now();

  const domain = {
    name: "HyperliquidSignTransaction",
    version: "1",
    chainId: 42161,
    verifyingContract:
      "0x0000000000000000000000000000000000000000" as `0x${string}`,
  };

  const builderFeeTypes = {
    "HyperliquidTransaction:ApproveBuilderFee": [
      { name: "hyperliquidChain", type: "string" },
      { name: "maxFeeRate", type: "string" },
      { name: "builder", type: "address" },
      { name: "nonce", type: "uint64" },
    ],
  };

  const builderFeeSig = ethers.Signature.from(
    await signer.signTypedData(domain, builderFeeTypes, {
      hyperliquidChain: "Mainnet",
      maxFeeRate: "0.1%",
      builder: BUILDER.b,
      nonce,
    }),
  );

  const builderFeeResult = (await hlExchange({
    action: {
      type: "approveBuilderFee",
      hyperliquidChain: "Mainnet",
      signatureChainId: "0xa4b1",
      maxFeeRate: "0.1%",
      builder: BUILDER.b.toLowerCase(),
      nonce,
    },
    nonce,
    signature: { r: builderFeeSig.r, s: builderFeeSig.s, v: builderFeeSig.v },
  })) as any;

  if (builderFeeResult?.status !== "ok") {
    throw new Error(
      `ApproveBuilderFee failed: ${JSON.stringify(builderFeeResult)}`,
    );
  }

  const agentNonce = nonce + 1;

  const agentTypes = {
    "HyperliquidTransaction:ApproveAgent": [
      { name: "hyperliquidChain", type: "string" },
      { name: "agentAddress", type: "address" },
      { name: "agentName", type: "string" },
      { name: "nonce", type: "uint64" },
    ],
  };

  const agentSig = ethers.Signature.from(
    await signer.signTypedData(domain, agentTypes, {
      hyperliquidChain: "Mainnet",
      agentAddress: agentWallet.address,
      agentName: "SiamDEX",
      nonce: agentNonce,
    }),
  );

  const agentResult = (await hlExchange({
    action: {
      type: "approveAgent",
      hyperliquidChain: "Mainnet",
      signatureChainId: "0xa4b1",
      agentAddress: agentWallet.address.toLowerCase(),
      agentName: "SiamDEX",
      nonce: agentNonce,
    },
    nonce: agentNonce,
    signature: { r: agentSig.r, s: agentSig.s, v: agentSig.v },
  })) as any;

  if (agentResult?.status !== "ok") {
    revokeAgent(userAddress);
    throw new Error(`ApproveAgent failed: ${JSON.stringify(agentResult)}`);
  }

  localStorage.setItem(agentKey(userAddress), agentWallet.privateKey);
}

function floatToWire(x: number, decimals?: number): string {
  const rounded =
    decimals !== undefined
      ? parseFloat(x.toFixed(decimals)).toString()
      : parseFloat(x.toFixed(8)).toString();
  if (rounded === "-0") return "0";
  return rounded;
}

// ─── Place Order ───────────────────────────────────────────

export async function placeOrder(
  params: PlaceOrderParams,
  userAddress: string,
): Promise<OrderResult> {
  const agentWallet = getAgentWallet(userAddress);
  if (!agentWallet) {
    return { status: "err", error: "กรุณา Setup Trading ก่อน" };
  }

  const nonce = Date.now();

  const marketSlippage = params.isBuy ? 1.03 : 0.97;
  const limitPx = params.isMarket
    ? parseFloat((params.limitPx * marketSlippage).toFixed(params.maxDecimals))
    : parseFloat(params.limitPx.toFixed(params.maxDecimals));

  const tif = params.isMarket ? "Ioc" : "Gtc";

  const action = {
    type: "order",
    orders: [
      {
        a: params.asset,
        b: params.isBuy,
        p: floatToWire(limitPx, params.maxDecimals),
        s: floatToWire(params.sz, params.szDecimals),
        r: params.reduceOnly ?? false,
        t: { limit: { tif } },
      },
    ],
    grouping: "na",
    builder: {
      b: BUILDER.b,
      f: BUILDER.f,
    },
  };

  const actionHash = createL1ActionHash({ action, nonce });

  const domain = {
    name: "Exchange",
    version: "1",
    chainId: 1337,
    verifyingContract:
      "0x0000000000000000000000000000000000000000" as `0x${string}`,
  };

  const types = {
    Agent: [
      { name: "source", type: "string" },
      { name: "connectionId", type: "bytes32" },
    ],
  };

  const signature = ethers.Signature.from(
    await agentWallet.signTypedData(domain, types, {
      source: "a",
      connectionId: actionHash,
    }),
  );

  const payload = {
    action,
    nonce,
    signature: { r: signature.r, s: signature.s, v: signature.v },
    vaultAddress: null,
  };

  try {
    const data = (await hlExchange(payload)) as any;
    if (data?.status === "ok") return { status: "ok", response: data };
    return { status: "err", error: JSON.stringify(data) };
  } catch (err) {
    return {
      status: "err",
      error: err instanceof Error ? err.message : "เกิดข้อผิดพลาด",
    };
  }
}

// ─── Update Leverage ───────────────────────────────────────

export async function updateLeverage(
  asset: string,
  leverage: number,
  isCross: boolean,
  userAddress: string,
): Promise<void> {
  const agentWallet = getAgentWallet(userAddress);
  if (!agentWallet) throw new Error("No agent wallet");

  const { index: assetIndex } = await getAssetInfo(asset);

  const nonce = Date.now();
  const action = {
    type: "updateLeverage",
    asset: assetIndex,
    isCross,
    leverage,
  };

  const actionHash = createL1ActionHash({ action, nonce });

  const domain = {
    name: "Exchange",
    version: "1",
    chainId: 1337,
    verifyingContract:
      "0x0000000000000000000000000000000000000000" as `0x${string}`,
  };
  const types = {
    Agent: [
      { name: "source", type: "string" },
      { name: "connectionId", type: "bytes32" },
    ],
  };

  const signature = ethers.Signature.from(
    await agentWallet.signTypedData(domain, types, {
      source: "a",
      connectionId: actionHash,
    }),
  );

  const data = (await hlExchange({
    action,
    nonce,
    signature: { r: signature.r, s: signature.s, v: signature.v },
  })) as any;

  if (data?.status !== "ok") throw new Error(JSON.stringify(data));
}
