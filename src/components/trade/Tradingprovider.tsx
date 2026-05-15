"use client";

import { useEffect } from "react";
import { useWalletStore } from "@/store/walletStore";
import { useTradingStore } from "@/store/tradingStore";
import { hlWS } from "@/lib/hl/websocket";

const BASE_URL = process.env.NEXT_PUBLIC_HL_API_URL!;

interface Props {
  asset: string;
  children: React.ReactNode;
}

// fetch meta ครั้งแรกแล้ว cache — maxLeverage เปลี่ยนนานมากครั้ง
let metaCache: { universe: { name: string; maxLeverage: number }[] } | null = null;
async function fetchMetaOnce() {
  if (metaCache) return metaCache;
  const res = await fetch(`${BASE_URL}/info`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ type: "meta" }),
  });
  metaCache = await res.json();
  return metaCache;
}

export default function TradingProvider({ asset, children }: Props) {
  const { address, isConnected } = useWalletStore();
  const { setAddress, setAsset } = useTradingStore();

  useEffect(() => {
    setAddress(isConnected ? address : null);
  }, [address, isConnected]);

  useEffect(() => {
    setAsset(asset);
  }, [asset]);

  // ── WebSocket allMids ────────────────────────────────────
  useEffect(() => {
    const unsub = hlWS.onMids((mids) => {
      useTradingStore.setState({ mids });
    });
    return () => { unsub(); };
  }, []);

  // ── WebSocket user subscriptions ─────────────────────────
  useEffect(() => {
    if (!isConnected || !address) return;

    const unsubOrders = hlWS.onOrders(address, (orders) => {
      useTradingStore.setState({ openOrders: orders as any });
    });

    const unsubPositions = hlWS.onPositions(address, (positions) => {
      useTradingStore.setState({ positions: positions as any });
    });

    const unsubFills = hlWS.onFills(address, (fills, isSnapshot) => {
      if (isSnapshot) {
        useTradingStore.setState({ fills: fills as any });
      } else {
        useTradingStore.setState((prev) => ({
          fills: [...(fills as any[]), ...prev.fills],
        }));
      }
    });

    return () => {
      unsubOrders();
      unsubPositions();
      unsubFills();
    };
  }, [address, isConnected]);

  // ── WebSocket activeAssetData — re-subscribe เมื่อ asset เปลี่ยน ──
  useEffect(() => {
    if (!isConnected || !address) return;

    const unsub = hlWS.onActiveAsset(address, asset, (data) => {
      useTradingStore.setState((prev) => ({
        availableBuy: data.availableToTrade
          ? Number(data.availableToTrade[0])
          : prev.availableBuy,
        availableSell: data.availableToTrade
          ? Number(data.availableToTrade[1])
          : prev.availableSell,
        leverage: data.leverage?.value
          ? Math.min(data.leverage.value, prev.maxLeverage)
          : prev.leverage,
      }));
    });

    // โหลด maxLeverage จาก meta cache (fetch ครั้งเดียว)
    fetchMetaOnce().then((meta) => {
      if (!meta?.universe) return;
      const idx = meta.universe.findIndex((a) => a.name === asset);
      if (idx !== -1) {
        useTradingStore.setState({ maxLeverage: meta.universe[idx].maxLeverage });
      }
    });

    return () => { unsub(); };
  }, [address, isConnected, asset]);

  return <>{children}</>;
}