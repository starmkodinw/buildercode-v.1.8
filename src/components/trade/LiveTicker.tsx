"use client";

import { useRef } from "react";
import { useExplorerTxs } from "@/hooks/useExplorerTxs";
import clsx from "clsx";
import Link from "next/link";

function fmtPrice(n: number) {
  if (n >= 1000)
    return n.toLocaleString(undefined, { maximumFractionDigits: 1 });
  if (n >= 1) return n.toLocaleString(undefined, { maximumFractionDigits: 3 });
  return n.toFixed(5);
}

export default function LiveTicker() {
  const txs = useExplorerTxs(60);
  const trackRef = useRef<HTMLDivElement>(null);

  // duplicate items เพื่อให้ scroll ต่อเนื่องไม่สะดุด
  const items = txs.length > 0 ? txs : [];

  function shortAddr(addr: string) {
    return `${addr.slice(0, 5)}...${addr.slice(-3)}`;
  }

  return (
    <Link
      href="/live"
      className="h-7 bg-bg-primary border-b border-border flex items-center
             overflow-hidden shrink-0 relative cursor-pointer
             hover:bg-bg-secondary transition-colors"
    >
      {/* gradient fade */}
      <div
        className="absolute left-0 top-0 h-full w-12 bg-gradient-to-r from-bg-primary
                  to-transparent z-10 pointer-events-none"
      />
      <div
        className="absolute right-0 top-0 h-full w-12 bg-gradient-to-l from-bg-primary
                  to-transparent z-10 pointer-events-none"
      />

      {/* Live dot */}
      <div className="absolute left-3 flex items-center gap-1 z-20 pointer-events-none">
        <span className="w-1.5 h-1.5 rounded-full bg-up animate-pulse shrink-0" />
      </div>

      {/* ticker content — pointer-events-none ทั้งหมด ให้ Link รับ click แทน */}
      <div className="pointer-events-none w-full overflow-hidden">
        {items.length === 0 ? (
          <div className="text-[10px] text-text-faint pl-8 animate-pulse">
            กำลังเชื่อมต่อ...
          </div>
        ) : (
          <div
            ref={trackRef}
            className="flex items-center gap-0 animate-ticker whitespace-nowrap"
            style={{ willChange: "transform" }}
          >
            {[...items, ...items, ...items].map((tx, i) => (
              <div
                key={`${tx.hash}-${i}`}
                className="flex items-center gap-1 px-4 border-r border-border/40 shrink-0"
              >
                {/* <span className={clsx(
              "w-1 h-1 rounded-full shrink-0",
              tx.side === "long" ? "bg-up" : "bg-down"
            )} /> */}
                <span
                  className={clsx(
                    "text-[10px] font-semibold",
                    tx.side === "long" ? "text-up" : "text-down",
                  )}
                >
                  {tx.side === "long" ? "▲" : "▼"}{" "}
                  <span className="text-[10px] font-mono text-text-primary font-medium">
                    {tx.asset}
                  </span>
                </span>
                <span className="text-[10px] font-mono text-text-secondary">
                  ${fmtPrice(tx.price)}
                </span>
                <span className="text-[10px] font-mono text-text-muted">
                  {shortAddr(tx.user)}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </Link>
  );
}
