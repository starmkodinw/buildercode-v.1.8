"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const BASE_URL = process.env.NEXT_PUBLIC_HL_API_URL!;

interface Props {
  asset: string;
  price: string | null;
  locale: string;
}

export default function PriceHeader({ asset, price, locale }: Props) {
  const base = locale === "th" ? "" : `/${locale}`;
  const [maxLeverage, setMaxLeverage] = useState<number | null>(null);
  const [prevDayPx, setPrevDayPx] = useState<number | null>(null);
  const [dayVolume, setDayVolume] = useState<number | null>(null);

  const isHip3 = asset.includes(":");
  const ticker = isHip3 ? asset.split(":")[1] : asset;
  const dexName = isHip3 ? asset.split(":")[0] : null;

  const numPrice = price ? Number(price) : null;
  const priceChange =
    numPrice && prevDayPx ? ((numPrice - prevDayPx) / prevDayPx) * 100 : null;

  useEffect(() => {
    const load = async () => {
      try {
        if (isHip3) {
          // HIP-3 — ดึง metaAndAssetCtxs แยกต่างหากต่อ dex เหมือนใน AssetSelector
          const dexCtxRes = await fetch(`${BASE_URL}/info`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ type: "metaAndAssetCtxs", dex: dexName }),
          })
            .then((r) => r.json())
            .catch(() => null);

          const dexMeta: any[] = dexCtxRes?.[0]?.universe ?? [];
          const dexCtxs: any[] = dexCtxRes?.[1] ?? [];

          // หา asset ใน dex universe
          const idx = dexMeta.findIndex(
            (a: any) => a.name === ticker || a.name === asset,
          );
          if (idx === -1) return;

          const ctx = dexCtxs[idx];
          setMaxLeverage(dexMeta[idx]?.maxLeverage ?? null);
          setPrevDayPx(ctx?.prevDayPx ? Number(ctx.prevDayPx) : null);
          setDayVolume(ctx?.dayNtlVlm ? Number(ctx.dayNtlVlm) : null);
        } else {
          // regular perp
          const res = await fetch(`${BASE_URL}/info`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ type: "metaAndAssetCtxs" }),
          });
          const [meta, ctxs] = await res.json();
          const idx = meta.universe.findIndex((a: any) => a.name === asset);
          if (idx !== -1) {
            setMaxLeverage(meta.universe[idx].maxLeverage ?? null);
            setPrevDayPx(Number(ctxs[idx]?.prevDayPx ?? 0) || null);
            setDayVolume(Number(ctxs[idx]?.dayNtlVlm ?? 0) || null);
          }
        }
      } catch {
        // ignore
      }
    };
    load();
  }, [asset]);

  const formatVolume = (v: number) => {
    if (v >= 1_000_000_000) return `$${(v / 1_000_000_000).toFixed(1)}B`;
    if (v >= 1_000_000) return `$${(v / 1_000_000).toFixed(1)}M`;
    return `$${(v / 1_000).toFixed(0)}K`;
  };

  return (
    <div className="flex items-center gap-6 px-4 py-2.5 bg-bg-primary border-b border-border">
      {/* Asset + Price */}
      <div className="flex items-baseline gap-2">
        <div className="flex items-center gap-1.5">
          <Link
            href={`${base}/coins/${ticker}`}
            target="_blank"
            className="group flex items-center gap-1 hover:opacity-80 transition-opacity"
          >
            <span className="text-sm font-bold text-text-primary">
              {ticker}/USDC
            </span>
            <svg
              className="w-4 h-4 text-text-faint opacity-0 group-hover:opacity-100 transition-opacity duration-150"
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
          </Link>
          {isHip3 && (
            <span className="text-[9px] font-semibold text-brand bg-blue-50 px-1.5 py-0.5 rounded">
              {dexName}
            </span>
          )}
        </div>
        <span className="text-lg font-bold font-mono text-text-primary">
          {numPrice ? numPrice : "—"}
        </span>
      </div>

      <div className="flex items-center gap-4 text-xs text-text-muted">
        {/* 24h Change */}
        <div>
          <span className="text-text-faint">24h </span>
          {priceChange !== null ? (
            <span
              className={`font-semibold ${priceChange >= 0 ? "text-up" : "text-down"}`}
            >
              {priceChange >= 0 ? "+" : ""}
              {priceChange.toFixed(2)}%
            </span>
          ) : (
            <span className="text-text-secondary">—</span>
          )}
        </div>

        {/* 24h Volume */}
        <div>
          <span className="text-text-faint">Vol </span>
          <span className="text-text-secondary font-medium">
            {dayVolume ? formatVolume(dayVolume) : "—"}
          </span>
        </div>

        {/* Max Leverage */}
        <div>
          <span className="text-text-faint">Max Leverage </span>
          <span className="text-text-secondary font-medium">
            {maxLeverage ? `${maxLeverage}×` : "—"}
          </span>
        </div>
      </div>
    </div>
  );
}
