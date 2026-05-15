"use client"

import clsx from "clsx"
import Link from "next/link"
import { PredictPosition } from "@/types/predict"

// Mock data — swap ด้วย real wallet positions เมื่อ HIP-4 mainnet
const MOCK_POSITIONS: PredictPosition[] = [
  {
    marketId: "1",
    marketTitle: "Will BTC reach $120k by end of 2025?",
    marketTitleTh: "Bitcoin จะแตะ $120,000 ภายในปี 2025?",
    marketSlug: "btc-120k-2025",
    side: "yes",
    shares: 161.3,
    avgPrice: 0.62,
    currentPrice: 0.67,
    pnl: 8.07,
    pnlPct: 8.06,
  },
  {
    marketId: "3",
    marketTitle: "Will there be a US recession in 2025?",
    marketTitleTh: "สหรัฐฯ จะเข้าสู่ภาวะถดถอยในปี 2025?",
    marketSlug: "us-recession-2025",
    side: "no",
    shares: 90.9,
    avgPrice: 0.55,
    currentPrice: 0.52,
    pnl: -2.73,
    pnlPct: -5.45,
  },
]

export function MyPositions() {
  if (MOCK_POSITIONS.length === 0) {
    return (
      <div className="border border-border rounded-xl p-8 text-center text-text-muted text-xs">
        ยังไม่มี position — กด <span className="text-text-primary font-semibold">ใช่</span> หรือ <span className="text-text-primary font-semibold">ไม่ใช่</span> บน market card เพื่อเริ่ม bet
      </div>
    )
  }

  return (
    <div className="border border-border rounded-xl overflow-hidden">
      <div className="px-4 py-3 border-b border-border flex items-center justify-between">
        <span className="text-xs font-semibold text-text-primary">Positions ของฉัน</span>
        <span className="text-[10px] text-text-muted">{MOCK_POSITIONS.length} รายการ</span>
      </div>
      <table className="w-full text-[11px]">
        <thead>
          <tr className="border-b border-border">
            {["Market", "Side", "Shares", "ราคาเฉลี่ย", "ราคาปัจจุบัน", "PnL"].map((h, i) => (
              <th
                key={h}
                className={clsx(
                  "px-4 py-2 text-text-muted font-medium",
                  i === 0 ? "text-left" : "text-right"
                )}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {MOCK_POSITIONS.map((p) => (
            <tr key={p.marketId} className="border-b border-border last:border-0 hover:bg-bg-secondary transition-colors">
              <td className="px-4 py-3 max-w-[220px]">
                <Link
                  href={`/predict/${p.marketSlug}`}
                  className="text-text-primary hover:text-brand font-medium line-clamp-1 transition-colors"
                >
                  {p.marketTitleTh}
                </Link>
              </td>
              <td className="px-4 py-3 text-right">
                <span className={clsx(
                  "px-2 py-0.5 rounded text-[10px] font-semibold",
                  p.side === "yes"
                    ? "bg-up/10 text-up border border-up/20"
                    : "bg-down/10 text-down border border-down/20"
                )}>
                  {p.side === "yes" ? "ใช่" : "ไม่ใช่"}
                </span>
              </td>
              <td className="px-4 py-3 text-right font-mono text-text-primary">
                {p.shares.toFixed(1)}
              </td>
              <td className="px-4 py-3 text-right font-mono text-text-secondary">
                {Math.round(p.avgPrice * 100)}¢
              </td>
              <td className="px-4 py-3 text-right font-mono text-text-primary">
                {Math.round(p.currentPrice * 100)}¢
              </td>
              <td className="px-4 py-3 text-right font-mono">
                <div className={clsx(
                  "font-semibold",
                  p.pnl >= 0 ? "text-up" : "text-down"
                )}>
                  {p.pnl >= 0 ? "+" : ""}${p.pnl.toFixed(2)}
                </div>
                <div className={clsx(
                  "text-[10px]",
                  p.pnl >= 0 ? "text-up" : "text-down"
                )}>
                  {p.pnlPct >= 0 ? "+" : ""}{p.pnlPct.toFixed(2)}%
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}