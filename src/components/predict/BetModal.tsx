"use client"

import { useState, useEffect } from "react"
import clsx from "clsx"
import { PredictMarket } from "@/types/predict"

interface Props {
  market: PredictMarket | null
  initialSide?: "yes" | "no"
  onClose: () => void
}

export function BetModal({ market, initialSide = "yes", onClose }: Props) {
  const [side, setSide]     = useState<"yes" | "no">(initialSide)
  const [amount, setAmount] = useState("")

  // sync side เมื่อเปิด modal ใหม่
  useEffect(() => {
    setSide(initialSide)
    setAmount("")
  }, [market, initialSide])

  if (!market) return null

  const price     = side === "yes" ? market.yesPrice : market.noPrice
  const shares    = amount ? (parseFloat(amount) / price).toFixed(2) : "—"
  const maxProfit = amount ? (parseFloat(amount) / price - parseFloat(amount)).toFixed(2) : "—"

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 p-4"
      onMouseDown={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      <div className="bg-white border border-border rounded-2xl shadow-xl w-full max-w-sm p-5 space-y-4">

        {/* Header */}
        <div className="flex items-start justify-between gap-2">
          <p className="text-xs font-semibold text-text-primary leading-snug">
            {market.titleTh}
          </p>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-text-muted hover:text-text-primary hover:bg-bg-secondary transition-colors shrink-0"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Side selector */}
        <div className="flex gap-2">
          <button
            onClick={() => setSide("yes")}
            className={clsx(
              "flex-1 py-2 rounded-lg text-xs font-semibold border transition-colors",
              side === "yes"
                ? "bg-up text-white border-up"
                : "text-text-muted border-border hover:bg-bg-secondary"
            )}
          >
            ใช่ · {Math.round(market.yesPrice * 100)}¢
          </button>
          <button
            onClick={() => setSide("no")}
            className={clsx(
              "flex-1 py-2 rounded-lg text-xs font-semibold border transition-colors",
              side === "no"
                ? "bg-down text-white border-down"
                : "text-text-muted border-border hover:bg-bg-secondary"
            )}
          >
            ไม่ใช่ · {Math.round(market.noPrice * 100)}¢
          </button>
        </div>

        {/* Amount input */}
        <div>
          <label className="text-[11px] text-text-muted mb-1 block">จำนวนเงิน (USDC)</label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.00"
            className="w-full bg-bg-secondary border border-border rounded-lg px-3 py-2
                       text-sm text-text-primary placeholder:text-text-faint
                       focus:outline-none focus:border-brand transition-colors"
          />
        </div>

        {/* Summary */}
        <div className="bg-bg-secondary border border-border rounded-lg p-3 space-y-2">
          {[
            { label: "Shares ที่ได้รับ",  value: shares,              cls: "text-text-primary" },
            { label: "กำไรสูงสุด",         value: `+$${maxProfit}`,    cls: "text-up" },
            { label: "ราคาต่อ share",      value: `${Math.round(price * 100)}¢`, cls: "text-text-primary" },
          ].map(({ label, value, cls }) => (
            <div key={label} className="flex justify-between text-[11px]">
              <span className="text-text-muted">{label}</span>
              <span className={clsx("font-mono font-semibold", cls)}>{value}</span>
            </div>
          ))}
        </div>

        {/* CTA */}
        <button
          disabled={!amount || parseFloat(amount) <= 0}
          className={clsx(
            "w-full py-2.5 rounded-lg text-xs font-semibold transition-colors",
            side === "yes"
              ? "bg-up hover:opacity-90 text-white"
              : "bg-down hover:opacity-90 text-white",
            "disabled:opacity-40 disabled:cursor-not-allowed"
          )}
        >
          ยืนยัน — {side === "yes" ? "ใช่" : "ไม่ใช่"}
        </button>

        {/* Testnet disclaimer */}
        <p className="text-center text-[10px] text-text-faint">
          🧪 HIP-4 ยังอยู่ใน testnet — ยังไม่สามารถ bet จริงได้
        </p>
      </div>
    </div>
  )
}