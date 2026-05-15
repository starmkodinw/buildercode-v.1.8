"use client";

import { useState, useMemo, use } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import clsx from "clsx";
import { usePredictMarket } from "@/hooks/usePredictMarket";
import { PredictMarket } from "@/types/predict";

function genHistory(basePrice: number, points = 30) {
  const arr: { t: string; yes: number }[] = [];
  let p = basePrice;
  for (let i = points; i >= 0; i--) {
    p = Math.max(0.03, Math.min(0.97, p + (Math.random() - 0.5) * 0.04));
    const d = new Date();
    d.setDate(d.getDate() - i);
    arr.push({
      t: d.toLocaleDateString("th-TH", { month: "short", day: "numeric" }),
      yes: p,
    });
  }
  arr[arr.length - 1].yes = basePrice;
  return arr;
}

export default function PredictEventPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);

  const [betSide, setBetSide] = useState<"yes" | "no">("yes");
  const [amount, setAmount] = useState(0);

  const {
    market: liveMarket,
    candles,
    orderbook,
    loading,
    error,
  } = usePredictMarket(slug);

  const market: PredictMarket | null = liveMarket
    ? {
        id: String(liveMarket.outcomeId),
        slug: liveMarket.slug,
        title: liveMarket.name,
        titleTh: liveMarket.titleTh,
        descriptionTh: liveMarket.descriptionTh,
        category: "crypto",
        status: liveMarket.isExpired ? "closed" : "open",
        yesPrice: liveMarket.yesPrice,
        noPrice: liveMarket.noPrice,
        volume24h: liveMarket.volume24h,
        totalVolume: liveMarket.volume24h,
        endDate: liveMarket.expiryTime
          ? new Date(liveMarket.expiryTime).toISOString()
          : "",
        liquidity: 0,
        openOrders: 0,
        trades24h: 0,
      }
    : null;

  const bids = useMemo(
    () => orderbook?.levels[0].slice(0, 8) ?? [],
    [orderbook],
  );
  const asks = useMemo(
    () => orderbook?.levels[1].slice(0, 8) ?? [],
    [orderbook],
  );

  const price =
    betSide === "yes" ? (market?.yesPrice ?? 0.5) : (market?.noPrice ?? 0.5);
  const shares = amount > 0 ? (amount / price).toFixed(2) : "—";
  const maxProfit = amount > 0 ? (amount / price - amount).toFixed(2) : "—";
  const yesPct = Math.round((market?.yesPrice ?? 0.5) * 100);
  const noPct = 100 - yesPct;
  const history =
    candles.length > 0 ? candles : genHistory(market?.yesPrice ?? 0.5);

  const QUICK_AMOUNTS = [1, 5, 10, 100];

  if (loading)
    return (
      <div className="min-h-screen bg-bg-primary flex items-center justify-center">
        <div className="text-text-muted text-xs animate-pulse">
          กำลังโหลด...
        </div>
      </div>
    );

  if (error || !market) return notFound();

  function fmtVol(n: number) {
    if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(1)}M`;
    if (n >= 1_000) return `$${(n / 1_000).toFixed(0)}K`;
    return `$${n.toFixed(0)}`;
  }

  // ── 3. daysLeft — ไม่แสดงถ้า NaN หรือ 0 ──────────────────
  function expiryBadge(endDate: string): string | null {
    if (!endDate) return null;
    const diff = new Date(endDate).getTime() - Date.now();
    if (isNaN(diff)) return null;
    if (diff <= 0) return "หมดเวลาแล้ว";
    const days = Math.floor(diff / 86_400_000);
    const hours = Math.floor((diff % 86_400_000) / 3_600_000);
    const mins = Math.floor((diff % 3_600_000) / 60_000);
    if (days > 0) return `หมดเวลาใน ${days} วัน`;
    if (hours > 0) return `หมดเวลาใน ${hours} ชม.`;
    return `หมดเวลาใน ${mins} นาที`;
  }

  const expiry = expiryBadge(market.endDate);

  const chartW = 600,
    chartH = 120;
  const minY = Math.min(...history.map((h) => h.yes));
  const maxY = Math.max(...history.map((h) => h.yes));
  const toX = (i: number) => (i / (history.length - 1)) * chartW;
  const toY = (v: number) =>
    chartH - ((v - minY) / (maxY - minY || 0.01)) * (chartH - 10) - 5;
  const points = history.map((h, i) => `${toX(i)},${toY(h.yes)}`).join(" ");
  const areaPoints = `0,${chartH} ${points} ${chartW},${chartH}`;

  return (
    <div className="min-h-screen bg-bg-primary">
      <div className="mx-auto p-6 space-y-5">
        {/* Breadcrumb */}
        <div className="flex items-center text-[11px] text-text-muted justify-between">
          <div className="flex gap-1.5">
            <Link
              href="/predict"
              className="hover:text-text-primary transition-colors"
            >
              ทำนายผล
            </Link>
            <span>/</span>
            <span className="text-text-primary line-clamp-1 max-w-[300px]">
              {market.titleTh}
            </span>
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

        <div className="flex gap-6 items-start flex-wrap lg:flex-nowrap">
          {/* ── LEFT ── */}
          <div className="flex-1 min-w-0 space-y-5">
            {/* Title + meta */}
            <div className="space-y-3">
              <h1 className="text-base font-bold text-text-primary leading-snug">
                {market.titleTh}
              </h1>

              {/* Stats row */}
              <div className="flex flex-wrap gap-4 text-[11px] text-text-muted">
                <span>
                  <span className="text-text-primary font-semibold">
                    {fmtVol(market.volume24h)}
                  </span>{" "}
                  volume 24h
                </span>
                {market.volume24h > 0 && (
                  <span>
                    <span
                      className={clsx(
                        "font-semibold",
                        (liveMarket?.change24h ?? 0) >= 0
                          ? "text-up"
                          : "text-down",
                      )}
                    >
                      {(liveMarket?.change24h ?? 0) >= 0 ? "+" : ""}
                      {(liveMarket?.change24h ?? 0).toFixed(1)}%
                    </span>{" "}
                    24h
                  </span>
                )}
                {/* 3. แสดง expiry เฉพาะเมื่อมีค่าจริง */}
                {expiry && (
                  <span
                    className={clsx(
                      "font-semibold",
                      market.status === "closed"
                        ? "text-text-faint"
                        : "text-text-primary",
                    )}
                  >
                    {expiry}
                  </span>
                )}
                {market.status === "closed" && (
                  <span className="px-2 py-0.5 rounded bg-bg-tertiary border border-border text-text-faint text-[10px]">
                    หมดเวลาแล้ว
                  </span>
                )}
              </div>
            </div>

            {/* Probability bar */}
            <div className="border border-border rounded-xl p-4 space-y-2">
              <div className="flex justify-between text-sm font-bold">
                <span className="text-up">
                  {liveMarket?.sideNames[0] ?? "Yes"} {yesPct}%
                </span>
                <span className="text-down">
                  {liveMarket?.sideNames[1] ?? "No"} {noPct}%
                </span>
              </div>
              <div className="h-2.5 rounded-full bg-bg-tertiary overflow-hidden">
                <div
                  className="h-full bg-up rounded-full transition-all"
                  style={{ width: `${yesPct}%` }}
                />
              </div>
            </div>

            {/* Price chart */}
            <div className="border border-border rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-text-primary">
                  ประวัติราคา
                </span>
                <span className="text-[10px] text-text-muted">
                  7 วันที่ผ่านมา
                </span>
              </div>
              <svg
                viewBox={`0 0 ${chartW} ${chartH}`}
                className="w-full"
                style={{ height: 100 }}
                preserveAspectRatio="none"
              >
                <defs>
                  <linearGradient id="yesGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop
                      offset="0%"
                      stopColor="var(--color-up)"
                      stopOpacity="0.15"
                    />
                    <stop
                      offset="100%"
                      stopColor="var(--color-up)"
                      stopOpacity="0"
                    />
                  </linearGradient>
                </defs>
                <polygon points={areaPoints} fill="url(#yesGrad)" />
                <polyline
                  points={points}
                  fill="none"
                  stroke="var(--color-up)"
                  strokeWidth="2"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            {/* 1. Order Book เท่านั้น — เอา activity ออก */}
            <div className="border border-border rounded-xl overflow-hidden">
              <div className="px-4 py-2.5 border-b border-border">
                <span className="text-xs font-semibold text-text-primary">
                  Order Book
                </span>
              </div>
              <div className="grid grid-cols-2 divide-x divide-border text-[11px]">
                <div>
                  <div className="px-4 py-2 border-b border-border text-text-muted font-medium text-center">
                    Bids · {liveMarket?.sideNames[0] ?? "Yes"}
                  </div>
                  {bids.length === 0 ? (
                    <div className="px-4 py-6 text-center text-text-faint">
                      ไม่มี orders
                    </div>
                  ) : (
                    bids.map((b, i) => (
                      <div
                        key={i}
                        className="flex justify-between px-4 py-1.5 hover:bg-up/5 transition-colors"
                      >
                        <span className="font-mono text-up">
                          {Math.round(Number(b.px) * 100)}¢
                        </span>
                        <span className="font-mono text-text-secondary">
                          {Number(b.sz).toLocaleString()}
                        </span>
                        <span className="font-mono text-text-faint text-[10px]">
                          {b.n} orders
                        </span>
                      </div>
                    ))
                  )}
                </div>
                <div>
                  <div className="px-4 py-2 border-b border-border text-text-muted font-medium text-center">
                    Asks · {liveMarket?.sideNames[1] ?? "No"}
                  </div>
                  {asks.length === 0 ? (
                    <div className="px-4 py-6 text-center text-text-faint">
                      ไม่มี orders
                    </div>
                  ) : (
                    asks.map((a, i) => (
                      <div
                        key={i}
                        className="flex justify-between px-4 py-1.5 hover:bg-down/5 transition-colors"
                      >
                        <span className="font-mono text-down">
                          {Math.round(Number(a.px) * 100)}¢
                        </span>
                        <span className="font-mono text-text-secondary">
                          {Number(a.sz).toLocaleString()}
                        </span>
                        <span className="font-mono text-text-faint text-[10px]">
                          {a.n} orders
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* ── RIGHT: Trading panel ── */}
          <div className="w-full lg:w-72 shrink-0 lg:sticky lg:top-6 space-y-3">
            <div className="border border-border rounded-xl overflow-hidden">
              <div className="px-4 py-3 border-b border-border flex items-center justify-between">
                <div className="flex gap-3 text-xs font-semibold">
                  <span className="text-text-primary border-b-2 border-brand pb-2 -mb-3">
                    Buy
                  </span>
                  <span className="text-text-muted pb-2 -mb-3 cursor-not-allowed">
                    Sell
                  </span>
                </div>
                <span className="text-[10px] text-text-muted px-2 py-1 bg-bg-tertiary rounded border border-border">
                  Market ∨
                </span>
              </div>

              <div className="p-4 space-y-4">
                <div className="flex gap-2">
                  <button
                    onClick={() => setBetSide("yes")}
                    className={clsx(
                      "flex-1 py-2.5 rounded-xl text-sm font-bold border transition-all",
                      betSide === "yes"
                        ? "bg-up text-white border-up shadow-sm"
                        : "text-text-muted border-border bg-bg-secondary hover:bg-bg-tertiary",
                    )}
                  >
                    {liveMarket?.sideNames[0] ?? "Yes"} {yesPct}¢
                  </button>
                  <button
                    onClick={() => setBetSide("no")}
                    className={clsx(
                      "flex-1 py-2.5 rounded-xl text-sm font-bold border transition-all",
                      betSide === "no"
                        ? "bg-down text-white border-down shadow-sm"
                        : "text-text-muted border-border bg-bg-secondary hover:bg-bg-tertiary",
                    )}
                  >
                    {liveMarket?.sideNames[1] ?? "No"} {noPct}¢
                  </button>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-text-muted">Amount</span>
                    <span className="text-2xl font-bold text-text-primary">
                      ${amount > 0 ? amount : "0"}
                    </span>
                  </div>

                  <div className="flex gap-1.5">
                    {QUICK_AMOUNTS.map((q) => (
                      <button
                        key={q}
                        onClick={() => setAmount((prev) => prev + q)}
                        className="flex-1 py-1.5 rounded-lg text-[11px] font-semibold
                                   bg-bg-secondary border border-border text-text-secondary
                                   hover:bg-bg-tertiary hover:text-text-primary transition-colors"
                      >
                        +${q}
                      </button>
                    ))}
                    <button
                      onClick={() => setAmount(999)}
                      className="flex-1 py-1.5 rounded-lg text-[11px] font-semibold
                                 bg-bg-secondary border border-border text-text-secondary
                                 hover:bg-bg-tertiary hover:text-text-primary transition-colors"
                    >
                      Max
                    </button>
                  </div>

                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted text-xs">
                      $
                    </span>
                    <input
                      type="number"
                      value={amount || ""}
                      onChange={(e) =>
                        setAmount(Math.max(0, Number(e.target.value)))
                      }
                      placeholder="0"
                      className="w-full pl-6 pr-3 py-2 bg-bg-secondary border border-border rounded-lg
                                 text-sm text-text-primary placeholder:text-text-faint
                                 focus:outline-none focus:border-brand transition-colors"
                    />
                    {amount > 0 && (
                      <button
                        onClick={() => setAmount(0)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted
                                   hover:text-text-primary text-xs transition-colors"
                      >
                        ✕
                      </button>
                    )}
                  </div>
                </div>

                {amount > 0 && (
                  <div className="bg-bg-secondary rounded-lg p-3 space-y-1.5 text-[11px]">
                    {[
                      {
                        label: "Shares",
                        value: shares,
                        cls: "text-text-primary",
                      },
                      {
                        label: "กำไรสูงสุด",
                        value: `+$${maxProfit}`,
                        cls: "text-up",
                      },
                      {
                        label: "ราคาต่อ share",
                        value: `${Math.round(price * 100)}¢`,
                        cls: "text-text-secondary",
                      },
                    ].map(({ label, value, cls }) => (
                      <div key={label} className="flex justify-between">
                        <span className="text-text-muted">{label}</span>
                        <span className={clsx("font-mono font-semibold", cls)}>
                          {value}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                <button
                  disabled={amount <= 0}
                  className={clsx(
                    "w-full py-3 rounded-xl text-sm font-bold transition-all",
                    amount > 0
                      ? "bg-brand text-white hover:opacity-90 shadow-sm"
                      : "bg-bg-tertiary text-text-faint cursor-not-allowed border border-border",
                  )}
                >
                  {amount > 0
                    ? `Trade · ${betSide === "yes" ? (liveMarket?.sideNames[0] ?? "Yes") : (liveMarket?.sideNames[1] ?? "No")} $${amount}`
                    : "Trade"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
