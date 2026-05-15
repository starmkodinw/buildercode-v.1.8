"use client";

import { useExplorerTxs } from "@/hooks/useExplorerTxs";
import clsx from "clsx";

function shortAddr(addr: string) {
  return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
}

function fmtPrice(n: number) {
  if (n >= 1000)
    return n.toLocaleString(undefined, { maximumFractionDigits: 1 });
  return n.toLocaleString(undefined, { maximumFractionDigits: 4 });
}

function timeAgo(ts: number) {
  const s = Math.floor((Date.now() - ts) / 1000);
  if (s < 60) return `${s}s`;
  return `${Math.floor(s / 60)}m`;
}

export default function LiveTxFeed() {
  const txs = useExplorerTxs(50);

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between px-3 py-2 border-b border-border shrink-0">
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-up animate-pulse" />
          <span className="text-[11px] font-semibold text-text-primary">
            Live Trades
          </span>
        </div>
        <span className="text-[10px] text-text-faint">{txs.length} recent</span>
      </div>

      {/* Feed */}
      <div className="flex-1 overflow-y-auto">
        {txs.length === 0 ? (
          <div className="flex items-center justify-center h-full text-[11px] text-text-faint">
            กำลังรอ trades...
          </div>
        ) : (
          txs.map((tx, i) => (
            <div
              key={tx.id + i}
              className="flex items-center gap-2 px-3 py-1.5 border-b border-border/50
                         hover:bg-bg-secondary transition-colors"
            >
              {/* Side badge */}
              <span
                className={clsx(
                  "text-[9px] font-bold px-1.5 py-0.5 rounded shrink-0",
                  tx.side === "long"
                    ? "bg-up/10 text-up"
                    : "bg-down/10 text-down",
                )}
              >
                {tx.side === "long" ? "L" : "S"}
              </span>

              {/* Asset + size */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1">
                  <span className="text-[11px] font-semibold text-text-primary">
                    {tx.asset}
                  </span>
                  {tx.assetType === "hip3" && (
                    <span className="text-[8px] text-brand bg-blue-50 px-1 py-0.5 rounded font-semibold">
                      HIP-3
                    </span>
                  )}
                  <span
                    className={clsx(
                      "text-[10px] font-medium",
                      tx.side === "long" ? "text-up" : "text-down",
                    )}
                  >
                    {tx.side === "long" ? "▲" : "▼"}
                  </span>
                </div>
                <div className="text-[10px] text-text-faint truncate">
                  {shortAddr(tx.user)}
                </div>
              </div>

              {/* Price + size */}
              <div className="text-right shrink-0">
                <div className="text-[11px] font-mono text-text-primary">
                  ${fmtPrice(tx.price)}
                </div>
                <div className="text-[10px] font-mono text-text-muted">
                  {tx.size} · {timeAgo(tx.time)}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
