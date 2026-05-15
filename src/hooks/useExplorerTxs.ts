"use client";

import { useState, useEffect, useRef } from "react";

export interface LiveTx {
  id: string;
  hash: string;
  user: string;
  side: "long" | "short";
  asset: string;
  assetType: "perp" | "hip3" | "spot" | "unknown";
  price: number;
  size: number;
  time: number;
}

// decode asset index → label
function decodeAsset(
  a: number,
  perpMap: Record<number, string>,
  hip3Map: Record<number, string>,
): { name: string; type: LiveTx["assetType"] } {
  if (a < 10000) {
    return {
      name: perpMap[a] ?? `PERP#${a}`, // ← ใช้ dynamic map
      type: "perp",
    };
  }
  if (a < 100000) {
    return { name: `SPOT#${a - 10000}`, type: "spot" };
  }
  if (hip3Map[a]) {
    return { name: hip3Map[a], type: "hip3" };
  }
  return { name: `HIP3#${a}`, type: "hip3" };
}

function parseOrder(
  raw: any,
  perpMap: Record<number, string>,
  hip3Map: Record<number, string>,
): LiveTx | null {
  try {
    if (raw.error) return null;
    if (raw.action?.type !== "order") return null;
    const order = raw.action.orders?.[0];
    if (!order) return null;

    const { name: asset, type: assetType } = decodeAsset(
      order.a,
      perpMap,
      hip3Map,
    );
    const price = Number(order.p);
    const size = Number(order.s);
    if (!price || !size) return null;

    return {
      id: raw.hash?.slice(0, 10) ?? String(raw.time),
      hash: raw.hash ?? "",
      user: raw.user ?? "",
      side: order.b ? "long" : "short",
      asset,
      assetType,
      price,
      size,
      time: raw.time,
    };
  } catch {
    return null;
  }
}

async function fetchPerpMeta(): Promise<Record<number, string>> {
  try {
    const res = await fetch("https://api.hyperliquid.xyz/info", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "metaAndAssetCtxs" }),
    }).then((r) => r.json());

    const universe = res?.[0]?.universe ?? [];
    const map: Record<number, string> = {};
    universe.forEach((asset: { name: string }, i: number) => {
      map[i] = asset.name;
    });
    return map;
  } catch {
    return {};
  }
}

// fetch HIP-3 asset map ครั้งเดียว
async function fetchHip3Map(): Promise<Record<number, string>> {
  try {
    const res = await fetch("https://api.hyperliquid.xyz/info", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "perpDexs" }),
    }).then((r) => r.json());

    const map: Record<number, string> = {};
    if (!Array.isArray(res)) return map;

    res.forEach((dex: any, dexIdx: number) => {
      if (!dex?.name || !Array.isArray(dex.assetToStreamingOiCap)) return;
      dex.assetToStreamingOiCap.forEach(
        ([fullCoin]: [string], coinIdx: number) => {
          // asset id = 100000 + dex_index * 10000 + index_in_meta
          const assetId = 100000 + dexIdx * 10000 + coinIdx;
          const ticker = fullCoin.includes(":")
            ? fullCoin.split(":")[1]
            : fullCoin;
          map[assetId] = ticker;
        },
      );
    });
    return map;
  } catch {
    return {};
  }
}

export function useExplorerTxs(maxItems = 50) {
  const [txs, setTxs] = useState<LiveTx[]>([]);
  const wsRef = useRef<WebSocket | null>(null);
  const hip3MapRef = useRef<Record<number, string>>({});
  const perpMapRef = useRef<Record<number, string>>({}); // ← เพิ่ม

  // fetch ทั้ง perp meta + HIP-3 map ตอน mount
  useEffect(() => {
    Promise.all([fetchPerpMeta(), fetchHip3Map()]).then(
      ([perpMap, hip3Map]) => {
        perpMapRef.current = perpMap;
        hip3MapRef.current = hip3Map;
      },
    );
  }, []);

  useEffect(() => {
    let active = true;

    function connect() {
      const ws = new WebSocket("wss://rpc.hyperliquid.xyz/ws");
      wsRef.current = ws;

      ws.onopen = () => {
        ws.send(
          JSON.stringify({
            method: "subscribe",
            subscription: { type: "explorerTxs" },
          }),
        );
      };

      ws.onmessage = (e) => {
        if (!active) return;
        try {
          const raw = JSON.parse(e.data);
          if (raw?.channel === "subscriptionResponse") return;

          const items: any[] = Array.isArray(raw) ? raw : [raw];
          const parsed = items
            .map((item) =>
              parseOrder(item, perpMapRef.current, hip3MapRef.current),
            )
            .filter((t): t is LiveTx => t !== null);

          if (parsed.length > 0) {
            setTxs((prev) => [...parsed, ...prev].slice(0, maxItems));
          }
        } catch {}
      };

      ws.onclose = () => {
        if (active) setTimeout(connect, 3000);
      };
      ws.onerror = () => ws.close();
    }

    connect();
    return () => {
      active = false;
      wsRef.current?.close();
    };
  }, [maxItems]);

  return txs;
}
