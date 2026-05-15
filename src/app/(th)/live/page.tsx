"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import clsx from "clsx";
import { useExplorerTxs, LiveTx } from "@/hooks/useExplorerTxs";
import UserAvatar from "@/components/trade/UserAvatar";
import CoinImage from "@/components/CoinImage"

const EXPLORER = "https://app.hyperliquid.xyz/explorer/tx/";

function fmtPrice(n: number) {
  if (n >= 1000)
    return n.toLocaleString(undefined, { maximumFractionDigits: 1 });
  if (n >= 1) return n.toLocaleString(undefined, { maximumFractionDigits: 4 });
  return n.toFixed(6);
}

function fmtSize(n: number) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(2)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return n.toLocaleString(undefined, { maximumFractionDigits: 3 });
}

function timeAgo(ts: number) {
  const s = Math.floor((Date.now() - ts) / 1000);
  if (s < 60) return `${s}s ago`;
  if (s < 3600) return `${Math.floor(s / 60)}m ago`;
  return `${Math.floor(s / 3600)}h ago`;
}

function shortAddr(addr: string) {
  return `${addr.slice(0, 5)}...${addr.slice(-3)}`;
}

// notional value = price * size
function notional(tx: LiveTx) {
  return tx.price * tx.size;
}

type Filter = "all" | "long" | "short";

export default function LiveTradePage() {
  const txs = useExplorerTxs(200);
  const [filter, setFilter] = useState<Filter>("all");
  const [search, setSearch] = useState("");
  const [minSize, setMinSize] = useState(0);
  const [hip3Filter, setHip3Filter] = useState(false);

  const filtered = useMemo(() => {
    return txs.filter((tx) => {
      if (filter === "long" && tx.side !== "long") return false;
      if (filter === "short" && tx.side !== "short") return false;
      if (search && !tx.asset.toLowerCase().includes(search.toLowerCase()))
        return false;
      if (minSize > 0 && notional(tx) < minSize) return false;
      if (hip3Filter && tx.assetType !== "hip3") return false;
      return true;
    });
  }, [txs, filter, search, minSize]);

  // stats
  const stats = useMemo(() => {
    const longs = txs.filter((t) => t.side === "long").length;
    const shorts = txs.filter((t) => t.side === "short").length;
    const totalNotional = txs.reduce((s, t) => s + notional(t), 0);
    const uniqueUsers = new Set(txs.map((t) => t.user)).size;
    return { longs, shorts, totalNotional, uniqueUsers };
  }, [txs]);

  function getCoinImageUrl(coin: string, isHip3: boolean, tx: LiveTx): string {
    // const base = "https://app.hyperliquid.xyz/coins"
    const base = "/coins"
  
    // HIP-3 — ใช้ dex:TICKER
    if (isHip3 && coin) {
      return `${base}/xyz_${coin}.svg`
    }
  
    // kBONK, kPEPE — ตัด k นำหน้าออก
    const normalized = coin.toLowerCase() === "kbonk" || coin.toLowerCase() === "kpepe"
      ? coin.slice(1)
      : coin
  
    return `${base}/${normalized.toUpperCase()}.svg`
  }

  return (
    <div className="bg-bg-primary min-h-screen">
      {/* Header */}
      <div className="bg-white p-6">
        <div className="mx-auto flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-down animate-pulse" />
            <h1 className="text-xl font-bold text-text-primary">Live Trades</h1>
          </div>

          {/* Stats bar */}
          {/* <div className="flex gap-6 text-[11px]">
            <div className="text-center">
              <div className="text-text-faint">Traders</div>
              <div className="font-bold text-text-primary">
                {stats.uniqueUsers}
              </div>
            </div>
            <div className="text-center">
              <div className="text-text-faint">Volume</div>
              <div className="font-bold text-text-primary">
                $
                {stats.totalNotional >= 1_000_000
                  ? `${(stats.totalNotional / 1_000_000).toFixed(1)}M`
                  : `${(stats.totalNotional / 1_000).toFixed(0)}K`}
              </div>
            </div>
            <div className="text-center">
              <div className="text-text-faint">Long</div>
              <div className="font-bold text-up">{stats.longs}</div>
            </div>
            <div className="text-center">
              <div className="text-text-faint">Short</div>
              <div className="font-bold text-down">{stats.shorts}</div>
            </div>
          </div> */}
          <div className="gap-2 flex-wrap hidden sm:flex">
            {/* Side filter */}
            <div className="flex items-center gap-2">
              {(["all", "long", "short"] as Filter[]).map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={clsx(
                    "px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors",
                    filter === f
                      ? f === "long"
                        ? "bg-up text-white border-up"
                        : f === "short"
                          ? "bg-down text-white border-down"
                          : "bg-bg-tertiary text-text-primary border-border"
                      : "text-text-muted border-border hover:bg-bg-secondary",
                  )}
                >
                  {f === "all"
                    ? "All"
                    : f === "long"
                      ? "▲ Long"
                      : "▼ Short"}
                </button>
              ))}
            </div>

            {/* Divider */}
            <div className="w-px h-8 bg-border" />

            {/* <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="ค้นหา coin เช่น BTC"
              className="px-3 py-1.5 bg-white border border-border rounded-lg text-xs
                        text-text-primary placeholder:text-text-faint
                        focus:outline-none focus:border-brand w-40 transition-colors"
            /> */}

            {/* Min size filter */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-text-primary">Min $</span>
              {[0, 1000, 10000, 100000].map((v) => (
                <button
                  key={v}
                  onClick={() => setMinSize(v)}
                  className={clsx(
                    "px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors",
                    minSize === v
                      ? "bg-bg-tertiary text-text-primary border-border"
                      : "text-text-muted border-border hover:bg-bg-secondary",
                  )}
                >
                  {v === 0 ? "All" : v >= 1000 ? `${v / 1000}K` : v}
                </button>
              ))}
            </div>

            {/* Divider */}
            <div className="w-px h-8 bg-border" />

            {/* HIP3 filter */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setHip3Filter(!hip3Filter)}
                className={clsx(
                  "px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors",
                  hip3Filter
                    ? "bg-bg-tertiary text-text-primary border-border"
                    : "text-text-muted border-border hover:bg-bg-secondary",
                )}
              >
                HIP-3
              </button>
            </div>

            {/* <span className="text-[10px] text-text-faint ml-auto">
            {filtered.length} trades
          </span> */}
          </div>
        </div>
      </div>

      <div className="mx-auto px-6 space-y-4">
        {/* Filters */}

        {/* Trade feed — card grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-20 text-text-muted text-sm animate-pulse">
            กำลังรอข้อมูล...
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
            {filtered.map((tx, i) => {
              const ntl = notional(tx);
              const isWhale = ntl >= 100_000;

              if (tx.asset.includes("SPOT")) {
                return null; // skip SPOT trades for now
              }

              return (
                <a
                  key={`${tx.hash}-${i}`}
                  href={`${EXPLORER}${tx.hash}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={clsx(
                    "rounded-xl p-4 flex flex-col gap-3",
                    "hover:shadow-sm transition-all group",
                    isWhale && "bg-yellow-400/30 border-none",
                    tx.assetType === "hip3" ? "bg-blue-100 border border-blue-200" : "bg-white border border-border",
                  )}
                >
                  {/* Top row: avatar + user + side badge */}
                  <div className="flex items-center gap-2">
                    {/* <UserAvatar address={tx.user} size={32} /> */}
                    <CoinImage
                      src={getCoinImageUrl(tx.asset, tx.assetType === "hip3", tx)}
                      alt={tx.asset}
                      size={32}
                      className="rounded-full shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="text-[11px] font-mono text-text-muted truncate">
                        {shortAddr(tx.user)}
                      </div>
                      <div className="text-[10px] text-text-faint">
                        {timeAgo(tx.time)}
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      {isWhale && (
                        <span className="text-[10px]" title="Whale">
                          🐋
                        </span>
                      )}
                      <span
                        className={clsx(
                          "text-[10px] font-bold px-2 py-0.5 rounded-full",
                          tx.side === "long"
                            ? "bg-up/10 text-up"
                            : "bg-down/10 text-down",
                        )}
                      >
                        {tx.side === "long" ? "▲ LONG" : "▼ SHORT"}
                      </span>
                    </div>
                  </div>

                  {/* Asset + price */}
                  <div className="flex items-end justify-between">
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-base font-bold text-text-primary">
                          {tx.asset}
                        </span>
                        {tx.assetType === "hip3" && (
                          <span
                            className="text-[8px] text-brand bg-blue-50
                                           px-1 py-0.5 rounded font-semibold border border-brand/20"
                          >
                            HIP-3
                          </span>
                        )}
                      </div>
                      <div className="text-xs font-mono text-text-muted">
                        ${fmtPrice(tx.price)}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-bold font-mono text-text-primary">
                        $
                        {ntl >= 1000
                          ? `${(ntl / 1000).toFixed(1)}K`
                          : ntl.toFixed(0)}
                      </div>
                      <div className="text-[10px] text-text-muted font-mono">
                        {fmtSize(tx.size)} {tx.asset}
                      </div>
                    </div>
                  </div>

                  {/* Bottom: notional bar */}
                  <div className="h-1 rounded-full bg-bg-tertiary overflow-hidden">
                    <div
                      className={clsx(
                        "h-full rounded-full transition-all",
                        tx.side === "long" ? "bg-up" : "bg-down",
                      )}
                      style={{
                        width: `${Math.min(100, (ntl / 200_000) * 100)}%`,
                      }}
                    />
                  </div>
                </a>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
