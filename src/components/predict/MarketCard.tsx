"use client";

import clsx from "clsx";
import Link from "next/link";
import { PredictMarket } from "@/types/predict";

function formatVolume(n: number) {
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `$${(n / 1_000).toFixed(0)}K`;
  return `$${n}`;
}

function daysLeft(endDate: string) {
  const diff = new Date(endDate).getTime() - Date.now();
  const days = Math.ceil(diff / 86_400_000);
  if (days <= 0) return "หมดเวลา";
  if (days === 1) return "เหลือ 1 วัน";
  return `เหลือ ${days} วัน`;
}

interface Props {
  market: PredictMarket;
  onBet: (market: PredictMarket, side: "yes" | "no") => void;
}

export function MarketCard({ market, onBet }: Props) {
  const yesPct = Math.round(market.yesPrice * 100);
  const noPct = 100 - yesPct;
  const yesLabel = market.sideNames?.[0] ?? "ใช่";
  const noLabel = market.sideNames?.[1] ?? "ไม่ใช่";

  return (
    <div
      className="bg-white border border-border rounded-xl p-4 flex flex-col gap-3
                    hover:border-brand/30 hover:shadow-sm transition-all group"
    >
      {/* Title — คลิกไปหน้า event detail */}
      <Link href={`/predict/${market.slug}`} className="block">
        <p
          className="text-xs font-semibold text-text-primary leading-snug line-clamp-2 min-h-[2.5rem]
                      group-hover:text-brand transition-colors"
        >
          {market.titleTh}
        </p>
      </Link>

      {/* Progress bar */}
      <div className="space-y-1.5">
        <div className="flex justify-between text-[11px] font-semibold">
          <span className="text-up">ใช่ {yesPct}%</span>
          <span className="text-down">ไม่ใช่ {noPct}%</span>
        </div>
        <div className="h-1.5 rounded-full bg-bg-tertiary overflow-hidden">
          <div
            className="h-full bg-up rounded-full transition-all"
            style={{ width: `${yesPct}%` }}
          />
        </div>
      </div>

      {/* Meta */}
      <div className="flex justify-between text-[10px] text-text-muted font-mono">
        <span>Vol {formatVolume(market.volume24h)}</span>
        {market.status === "closed" ? (
          <span className="text-text-faint bg-bg-tertiary px-1.5 py-0.5 rounded">
            หมดเวลา
          </span>
        ) : (
          <span>{daysLeft(market.endDate)}</span>
        )}
      </div>

      {/* Bet buttons */}
      <div className="flex gap-2 mt-auto">
        <button
          onClick={() => onBet(market, "yes")}
          className="flex-1 py-1.5 rounded-lg text-[11px] font-semibold border transition-colors
                     text-up border-up/30 bg-up/5 hover:bg-up/10"
        >
          {yesLabel}
        </button>
        <button
          onClick={() => onBet(market, "no")}
          className="flex-1 py-1.5 rounded-lg text-[11px] font-semibold border transition-colors
                     text-down border-down/30 bg-down/5 hover:bg-down/10"
        >
          {noLabel}
        </button>
      </div>
    </div>
  );
}
