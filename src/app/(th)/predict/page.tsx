"use client";

import { useState, useMemo } from "react";
import clsx from "clsx";
import { CategoryFilter } from "@/components/predict/CategoryFilter";
import { BetModal } from "@/components/predict/BetModal";
import { MyPositions } from "@/components/predict/MyPositions";
import { usePredictMarkets } from "@/hooks/usePredictMarkets";
import { MarketCategory, PredictMarket } from "@/types/predict";
import { LiveMarket } from "@/lib/hl/predict";

// แปลง LiveMarket → PredictMarket format ที่ UI ใช้
function toUiMarket(m: LiveMarket): PredictMarket {
  return {
    id: String(m.outcomeId),
    slug: m.slug,
    title: m.name,
    titleTh: m.titleTh,
    descriptionTh: m.descriptionTh,
    category: m.type === "priceBinary" ? "crypto" : "other",
    status: m.isExpired ? "closed" : "open", // ← ใช้ isExpired แทน
    yesPrice: m.yesPrice,
    noPrice: m.noPrice,
    volume24h: m.volume24h,
    totalVolume: m.volume24h,
    endDate: m.expiryTime ? new Date(m.expiryTime).toISOString() : "",
    sideNames: m.sideNames,
    underlying: m.underlying,
    targetPrice: m.targetPrice,
    period: m.period,
  };
}

function guessCategory(name: string): MarketCategory {
  const n = name.toLowerCase();
  if (/btc|eth|sol|hype|crypto|price/.test(n)) return "crypto";
  if (/election|president|vote|senate|congress/.test(n)) return "politics";
  if (/world cup|nba|nfl|soccer|football|championship/.test(n)) return "sports";
  return "other";
}

function fmtVol(n: number) {
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `$${(n / 1_000).toFixed(0)}K`;
  return `$${n.toFixed(0)}`;
}

interface BetTarget {
  market: PredictMarket;
  side: "yes" | "no";
}

export default function PredictPage() {
  const {
    markets: live,
    loading,
    error,
    lastUpdated,
    refetch,
  } = usePredictMarkets();
  const [category, setCategory] = useState<MarketCategory>("all");
  const [betTarget, setBetTarget] = useState<BetTarget | null>(null);

  const uiMarkets = useMemo(() => live.map(toUiMarket), [live]);

  const filtered = useMemo(
    () =>
      category === "all"
        ? uiMarkets
        : uiMarkets.filter((m) => m.category === category),
    [uiMarkets, category],
  );

  const totalVol24h = live.reduce((s, m) => s + m.volume24h, 0);

  return (
    <div className="min-h-screen bg-bg-primary">
      <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between flex-wrap gap-3 border-b border-border pb-5">
          <div>
            <h1 className="text-lg font-bold text-text-primary">
              ทำนายผล (Prediction Market)
            </h1>
            <p className="text-xs text-text-muted mt-0.5">
              ทายผลเหตุการณ์จริง รับผลตอบแทนจากการวิเคราะห์ที่แม่นยำ
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span
              className="px-2.5 py-1 rounded-lg bg-emerald-400 border border-emerald-500
                             text-[11px] font-semibold text-black"
            >
              🧪 Testnet
            </span>
          </div>
        </div>

        {/* Stats */}
        <div className="flex gap-6 text-[11px] text-text-muted flex-wrap">
          <span>
            <span className="text-text-primary font-semibold">
              {live.length}
            </span>{" "}
            markets
          </span>
          <span>
            <span className="text-text-primary font-semibold">
              {fmtVol(totalVol24h)}
            </span>{" "}
            volume 24h
          </span>
          <span>
            <span className="text-text-primary font-semibold">HIP-4</span>{" "}
            protocol
          </span>
        </div>

        <CategoryFilter selected={category} onChange={setCategory} />

        {/* Error state */}
        {error && (
          <div className="border border-down/30 bg-down/5 rounded-xl p-4 text-xs text-down flex items-center justify-between">
            <span>⚠️ {error}</span>
            <button onClick={refetch} className="underline hover:no-underline">
              ลองอีกครั้ง
            </button>
          </div>
        )}

        {/* Loading skeleton */}
        {loading && !error && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="bg-white border border-border rounded-xl p-4 space-y-3 animate-pulse"
              >
                <div className="h-3 bg-bg-tertiary rounded w-3/4" />
                <div className="h-3 bg-bg-tertiary rounded w-1/2" />
                <div className="h-1.5 bg-bg-tertiary rounded-full" />
                <div className="flex gap-2">
                  <div className="flex-1 h-7 bg-bg-tertiary rounded-lg" />
                  <div className="flex-1 h-7 bg-bg-tertiary rounded-lg" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Market Grid */}
        {!loading && !error && (
          <>
            {filtered.length === 0 ? (
              <div className="text-center text-text-muted text-sm py-20">
                {live.length === 0
                  ? "ยังไม่มี market บน testnet"
                  : "ไม่มี market ในหมวดนี้"}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {filtered.map((m) => {
                  const yesPct = Math.round(m.yesPrice * 100);
                  const noPct = 100 - yesPct;
                  const live_m = live.find((l) => l.slug === m.slug);
                  const change = live_m?.change24h ?? 0;

                  return (
                    <div
                      key={m.id}
                      className="bg-white border border-border rounded-xl p-4 flex flex-col gap-3
                                 hover:border-brand/30 hover:shadow-sm transition-all group"
                    >
                      <a href={`/predict/${m.slug}`} className="block">
                        <p
                          className="text-xs font-semibold text-text-primary leading-snug line-clamp-2 min-h-[2.5rem]
                                      group-hover:text-brand transition-colors"
                        >
                          {m.titleTh}
                        </p>
                      </a>

                      <div className="space-y-1.5">
                        <div className="flex justify-between text-[11px] font-semibold">
                          <span className="text-up">ใช่ {yesPct}%</span>
                          <span
                            className={clsx(
                              "text-[10px] font-mono",
                              change >= 0 ? "text-up" : "text-down",
                            )}
                          >
                            {change >= 0 ? "+" : ""}
                            {change.toFixed(1)}%
                          </span>
                          <span className="text-down">ไม่ใช่ {noPct}%</span>
                        </div>
                        <div className="h-1.5 rounded-full bg-bg-tertiary overflow-hidden">
                          <div
                            className="h-full bg-up rounded-full"
                            style={{ width: `${yesPct}%` }}
                          />
                        </div>
                      </div>

                      <div className="flex justify-between text-[10px] text-text-muted font-mono">
                        <span>Vol {fmtVol(m.volume24h)}</span>
                        <span>
                          {new Date(m.endDate) > new Date()
                            ? `เหลือ ${Math.ceil((new Date(m.endDate).getTime() - Date.now()) / 86_400_000)} วัน`
                            : "หมดเวลา"}
                        </span>
                      </div>

                      <div className="flex gap-2 mt-auto">
                        <button
                          onClick={() =>
                            setBetTarget({ market: m, side: "yes" })
                          }
                          className="flex-1 py-1.5 rounded-lg text-[11px] font-semibold border transition-colors
                                     text-up border-up/30 bg-up/5 hover:bg-up/10"
                        >
                          ใช่
                        </button>
                        <button
                          onClick={() =>
                            setBetTarget({ market: m, side: "no" })
                          }
                          className="flex-1 py-1.5 rounded-lg text-[11px] font-semibold border transition-colors
                                     text-down border-down/30 bg-down/5 hover:bg-down/10"
                        >
                          ไม่ใช่
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="pt-4 border-t border-border space-y-3">
              <h2 className="text-xs font-bold text-text-primary">
                Positions ของฉัน
              </h2>
              <MyPositions />
            </div>
          </>
        )}
      </div>

      <BetModal
        market={betTarget?.market ?? null}
        initialSide={betTarget?.side}
        onClose={() => setBetTarget(null)}
      />
    </div>
  );
}
