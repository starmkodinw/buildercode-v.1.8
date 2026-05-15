"use client";

import { useState, useRef, useEffect } from "react";
import { useWalletStore } from "@/store/walletStore";
import { useTradingStore } from "@/store/tradingStore";

interface Props {
  asset: string;
}

const HL_EXPLORER = "https://app.hyperliquid.xyz/explorer";
const STORAGE_KEY_FILTER = "SiamDEX_history_filter";
type FilterMode = "active" | "all";

export default function TradeHistory({ asset }: Props) {
  const { isConnected, address } = useWalletStore();
  const allFills = useTradingStore((s) => s.fills.sort((a, b) => b.time - a.time)); // sort by time desc
  const [filterMode, setFilterMode] = useState<FilterMode>(() =>
    typeof window !== "undefined"
      ? ((localStorage.getItem(STORAGE_KEY_FILTER) as FilterMode) ?? "active")
      : "active",
  );
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const fills =
    filterMode === "active"
      ? allFills.filter((f) => f.coin === asset)
      : allFills;

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    if (dropdownOpen) document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [dropdownOpen]);

  if (!isConnected) return null;

  const handleSetFilter = (mode: FilterMode) => {
    setFilterMode(mode);
    localStorage.setItem(STORAGE_KEY_FILTER, mode);
    setDropdownOpen(false);
  };

  return (
    <div className="bg-bg-primary h-full">
      {fills.length === 0 ? (
        <div className="px-4 py-3 text-[11px] text-text-muted">
          ไม่มีประวัติการเทรด
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-[11px]">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left px-4 py-2 text-text-muted font-medium">
                  เวลา
                </th>
                <th className="text-left px-4 py-2 text-text-muted font-medium">
                  เหรียญ
                </th>
                <th className="text-left px-4 py-2 text-text-muted font-medium">
                  รายการ
                </th>
                <th className="text-right px-4 py-2 text-text-muted font-medium">
                  ราคา
                </th>
                <th className="text-right px-4 py-2 text-text-muted font-medium">
                  ขนาด
                </th>
                <th className="text-right px-4 py-2 text-text-muted font-medium">
                  มูลค่า
                </th>
                <th className="text-right px-4 py-2 text-text-muted font-medium">
                  ค่าธรรมเนียม
                </th>
                <th className="text-right px-4 py-2 text-text-muted font-medium">
                  PnL ปิด
                </th>
                <th className="text-right px-4 py-2 text-text-muted font-medium">
                  <div className="relative flex justify-end" ref={dropdownRef}>
                    <button
                      onClick={() => setDropdownOpen((o) => !o)}
                      className="flex items-center gap-1 px-2 py-0.5 rounded-lg border border-border text-text-muted hover:text-text-primary hover:bg-bg-secondary transition-colors text-[10px] font-semibold"
                    >
                      {filterMode === "active" ? asset : "ALL"}
                      <svg
                        className={`w-3 h-3 transition-transform ${dropdownOpen ? "rotate-180" : ""}`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </button>
                    {dropdownOpen && (
                      <div className="absolute top-full right-0 mt-1 w-32 bg-white border border-border rounded-xl shadow-lg overflow-hidden z-50">
                        <button
                          onClick={() => {
                            handleSetFilter("active");
                          }}
                          className={`w-full text-left px-3 py-2 text-[11px] hover:bg-bg-secondary transition-colors ${filterMode === "active" ? "font-bold text-text-primary" : "text-text-secondary"}`}
                        >
                          <div className="flex items-center justify-between">
                            <span>{asset}</span>
                            {filterMode === "active" && (
                              <span className="text-brand">✓</span>
                            )}
                          </div>
                          <div className="text-[10px] text-text-faint">
                            เฉพาะเหรียญนี้
                          </div>
                        </button>
                        <div className="border-t border-border" />
                        <button
                          onClick={() => {
                            handleSetFilter("all");
                          }}
                          className={`w-full text-left px-3 py-2 text-[11px] hover:bg-bg-secondary transition-colors ${filterMode === "all" ? "font-bold text-text-primary" : "text-text-secondary"}`}
                        >
                          <div className="flex items-center justify-between">
                            <span>ALL</span>
                            {filterMode === "all" && (
                              <span className="text-brand">✓</span>
                            )}
                          </div>
                          <div className="text-[10px] text-text-faint">
                            ทุกเหรียญ
                          </div>
                        </button>
                      </div>
                    )}
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              {fills.map((f, i) => {
                const isBuy = f.side === "B";
                const pnl = Number(f.closedPnl);
                const isClose = f.dir.startsWith("Close");
                const isLiquidation = !!(f as any).liquidation?.liquidatedUser;
                const tradeValue = Number(f.px) * Number(f.sz);
                const hash = (f as any).hash as string | undefined;
                const explorerUrl = hash
                  ? `${HL_EXPLORER}/tx/${hash}`
                  : `${HL_EXPLORER}/address/${address}`;
                const timeStr = new Date(f.time).toLocaleString("th-TH", {
                  year: "2-digit",
                  month: "short",
                  day: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                });

                return (
                  <tr
                    key={i}
                    className={`border-b border-border last:border-0 hover:bg-bg-secondary transition-colors ${isLiquidation ? "bg-red-50/50" : ""}`}
                  >
                    {/* เวลา + tx link */}
                    <td className="px-4 py-2">
                      <div className="flex items-center gap-1.5">
                        <span className="text-text-muted font-mono">
                          {timeStr}
                        </span>
                        <a
                          href={explorerUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          title={
                            hash
                              ? `Tx: ${hash.slice(0, 10)}...`
                              : "ดูบน Explorer"
                          }
                          className="text-text-faint hover:text-brand transition-colors"
                        >
                          <svg
                            className="w-3 h-3"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                            />
                          </svg>
                        </a>
                      </div>
                    </td>

                    {/* เหรียญ */}
                    <td className="px-4 py-2 font-semibold text-text-primary">
                      {f.coin}
                    </td>

                    {/* รายการ + liq badge */}
                    <td className="px-4 py-2">
                      <div className="flex items-center gap-1.5">
                        <span
                          className={`font-semibold ${isBuy ? "text-up" : "text-down"}`}
                        >
                          {f.dir}
                        </span>
                        {isLiquidation && (
                          <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-red-100 text-down border border-red-200">
                            Liq
                          </span>
                        )}
                      </div>
                    </td>

                    {/* ราคา */}
                    <td className="px-4 py-2 text-right font-mono text-text-primary">
                      ${Number(f.px).toLocaleString()}
                    </td>

                    {/* ขนาด */}
                    <td className="px-4 py-2 text-right font-mono text-text-secondary">
                      {Number(f.sz)}
                    </td>

                    {/* มูลค่า */}
                    <td className="px-4 py-2 text-right font-mono text-text-secondary">
                      $
                      {tradeValue.toLocaleString(undefined, {
                        maximumFractionDigits: 2,
                      })}
                    </td>

                    {/* ค่าธรรมเนียม */}
                    <td className="px-4 py-2 text-right font-mono text-text-muted">
                      ${Number(f.fee).toFixed(4)}
                    </td>

                    {/* PnL */}
                    <td className="px-4 py-2 text-right font-mono">
                      {isClose ? (
                        <span className={pnl >= 0 ? "text-up" : "text-down"}>
                          {pnl >= 0 ? "+" : ""}${pnl.toFixed(2)}
                        </span>
                      ) : (
                        <span className="text-text-faint">—</span>
                      )}
                    </td>

                    {/* action column ว่าง */}
                    <td className="px-4 py-2" />
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
