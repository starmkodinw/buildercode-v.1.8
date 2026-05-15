import { ethers } from "ethers";

const HL_CHAIN_ID = 1337; // Hyperliquid L1

// Order types สำหรับ EIP-712
const ORDER_TYPES = {
  Agent: [
    { name: "source", type: "string" },
    { name: "connectionId", type: "bytes32" },
  ],
  Order: [
    { name: "asset", type: "uint32" },
    { name: "isBuy", type: "bool" },
    { name: "limitPx", type: "uint64" },
    { name: "sz", type: "uint64" },
    { name: "reduceOnly", type: "bool" },
    { name: "cloid", type: "bytes16" },
  ],
  OrdreWire: [
    { name: "asset", type: "uint32" },
    { name: "isBuy", type: "bool" },
    { name: "limitPx", type: "string" },
    { name: "sz", type: "string" },
    { name: "reduceOnly", type: "bool" },
    { name: "orderType", type: "string" },
    { name: "cloid", type: "string" },
  ],
};

export function floatToWire(x: number): string {
  const rounded = x.toFixed(8).replace(/\.?0+$/, "");
  return rounded;
}

export function floatToIntForHashing(x: number): bigint {
  return BigInt(Math.round(x * 1e8));
}

export interface OrderWire {
  asset: number;
  isBuy: boolean;
  limitPx: string;
  sz: string;
  reduceOnly: boolean;
  orderType: string;
  cloid: string;
}

export interface BuilderFee {
  b: string; // builder address
  f: number; // fee in bps
}

export async function signOrder(
  signer: ethers.Signer,
  order: OrderWire,
  vaultAddress: string | null,
  builderFee: BuilderFee
): Promise<{ r: string; s: string; v: number }> {
  const domain = {
    name: "Exchange",
    version: "1",
    chainId: HL_CHAIN_ID,
    verifyingContract: "0x0000000000000000000000000000000000000000" as `0x${string}`,
  };

  const value = {
    source: vaultAddress ? "b" : "a",
    connectionId: ethers.hexlify(ethers.randomBytes(32)),
  };

  // @ts-ignore — ethers signTypedData
  const signature = await signer.signTypedData(domain, ORDER_TYPES, value);
  const sig = ethers.Signature.from(signature);

  return {
    r: sig.r,
    s: sig.s,
    v: sig.v,
  };
}