"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import clsx from "clsx";
import CoinImage from "@/components/CoinImage"

const BASE_URL = process.env.NEXT_PUBLIC_HL_API_URL!;
const STORAGE_KEY = "SiamDEX_asset_tabs";
const DEFAULT_ASSETS = ["BTC", "xyz:GOLD", "xyz:CL", "xyz:TSLA", "xyz:SP500"];
const CACHE_TTL = 60_000; // 60 วินาที

const ASSET_COLORS: Record<string, string> = {
  BTC: "#f7931a",
  ETH: "#627eea",
  SOL: "#9945ff",
  ARB: "#2d9cdb",
  HYPE: "#00d4aa",
  BIO: "#22c55e",
  WIF: "#a855f7",
  PEPE: "#4ade80",
  DOGE: "#eab308",
  GOLD: "#f59e0b",
  SILVER: "#9ca3af",
  WTIOIL: "#78716c",
  BRENTOIL: "#78716c",
  SP500: "#3b82f6",
  XYZ100: "#8b5cf6",
};

function getColor(coin: string) {
  const ticker = coin.includes(":") ? coin.split(":")[1] : coin;
  return ASSET_COLORS[ticker] ?? ASSET_COLORS[coin] ?? "#6b7280";
}

function getLoadingColor(coin: string) {
  return "#a8afbd";
}

function getIcon(coin: string) {
  const ticker = coin.includes(":") ? coin.split(":")[1] : coin;
  return ticker.slice(0, 2);
}

function getCoinImageUrl(coin: string, isHip3: boolean, dex: string): string {
  // const base = "https://app.hyperliquid.xyz/coins"
  const base = "/coins"

  // HIP-3 — ใช้ dex:TICKER
  if (isHip3 && dex && coin) {
    return `${base}/${dex}_${coin}.svg`
  }

  // kBONK, kPEPE — ตัด k นำหน้าออก
  const normalized = coin.toLowerCase() === "kbonk" || coin.toLowerCase() === "kpepe"
    ? coin.slice(1)
    : coin

  return `${base}/${normalized.toUpperCase()}.svg`
}

function loadTabs(): string[] {
  if (typeof window === "undefined") return DEFAULT_ASSETS;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {}
  return DEFAULT_ASSETS;
}

interface AssetRow {
  coin: string;
  ticker: string;
  dex: string;
  isHip3: boolean;
  markPx: string;
  prevDayPx: string;
  dayNtlVlm: string;
  openInterest: string;
  maxLeverage: number;
}

interface TabMeta {
  coin: string
  ticker: string
  dex: string
  isHip3: boolean
}

// ── Cache ────────────────────────────────────────────────────
const cache: {
  perp: AssetRow[];
  hip3: AssetRow[];
  ts: number;
} = { perp: [], hip3: [], ts: 0 };

// ── Formatters ───────────────────────────────────────────────
function formatChange(mark: string, prev: string) {
  const m = Number(mark),
    p = Number(prev);
  if (!p) return { abs: "—", pct: "—", positive: true };
  const abs = m - p;
  const pct = (abs / p) * 100;
  const positive = abs >= 0;
  const sign = positive ? "+" : "";
  return {
    abs: `${sign}${Math.abs(abs) > 100 ? abs.toFixed(1) : abs.toFixed(3)}`,
    pct: `${sign}${pct.toFixed(2)}%`,
    positive,
  };
}

function fmtVol(v: string) {
  const n = Number(v);
  if (!n) return "—";
  if (n >= 1_000_000_000) return `$${(n / 1_000_000_000).toFixed(2)}B`;
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(2)}M`;
  if (n >= 1_000) return `$${(n / 1_000).toFixed(1)}K`;
  return `$${n.toFixed(0)}`;
}

function fmtPrice(px: string) {
  const n = Number(px);
  if (!n) return "—";
  const s = n.toString();
  const dec = s.includes(".") ? s.split(".")[1].length : 0;
  return n.toLocaleString(undefined, {
    minimumFractionDigits: Math.min(dec, 4),
    maximumFractionDigits: Math.min(dec, 4),
  });
}

type SortKey = "ticker" | "markPx" | "change" | "dayNtlVlm" | "openInterest";
type SortDir = "asc" | "desc";

interface Props {
  selected: string;
  onSelect: (key: string) => void;
}

type TabType = "perp" | "hip3";

export default function AssetSelector({ selected, onSelect }: Props) {
  const [tabs, setTabs] = useState<string[]>(DEFAULT_ASSETS);
  const [tabMeta, setTabMeta] = useState<Record<string, TabMeta>>({})
  const [mounted, setMounted] = useState(false);
  const [showPanel, setShowPanel] = useState(false);
  const [activeTab, setActiveTab] = useState<TabType>("perp");
  const [search, setSearch] = useState("");
  const [perpAssets, setPerpAssets] = useState<AssetRow[]>([]);
  const [hip3Assets, setHip3Assets] = useState<AssetRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [activeDex, setActiveDex] = useState<string>("all");
  const [sortKey, setSortKey] = useState<SortKey>("dayNtlVlm");
  const [sortDir, setSortDir] = useState<SortDir>("desc");
  const panelRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const saved = loadTabs();
    setTabs(saved);
    setMounted(true);

    fetchAssets(saved)
  }, []);

  useEffect(() => {
    if (!mounted) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tabs));
  }, [tabs, mounted]);

  // ── Fetch with cache ─────────────────────────────────────
  const fetchAssets = useCallback(async (currentTabs?: string[]) => {
    const now = Date.now();
    // ใช้ cache เฉพาะเมื่อมีทั้ง perp และ hip3
    if (
      cache.ts &&
      now - cache.ts < CACHE_TTL &&
      cache.perp.length > 0 &&
      cache.hip3.length > 0
    ) {
      setPerpAssets(cache.perp);
      setHip3Assets(cache.hip3);

      // populate meta จาก cache ด้วย
      const tabsToResolve = currentTabs ?? tabs
      setTabMeta((prev) => {
        const next = { ...prev }
        const allRows = [...cache.perp, ...cache.hip3]
        for (const coin of tabsToResolve) {
          if (next[coin]) continue
          const found = allRows.find((a) => a.coin === coin)
          if (found) {
            next[coin] = {
              coin: found.coin,
              ticker: found.ticker,
              dex: found.dex,
              isHip3: found.isHip3,
            }
          }
        }
        return next
      })
      return;
    }

    setLoading(true);
    try {
      const [metaCtxs, perpDexs] = await Promise.all([
        fetch(`${BASE_URL}/info`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ type: "metaAndAssetCtxs" }),
        }).then((r) => r.json()),
        fetch(`${BASE_URL}/info`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ type: "perpDexs" }),
        }).then((r) => r.json()),
      ]);

      const [meta, ctxs] = metaCtxs;

      // regular perps
      const perps: AssetRow[] = meta.universe
        .map((a: any, i: number) => ({
          coin: a.name,
          ticker: a.name,
          dex: "HL",
          isHip3: false,
          markPx: ctxs[i]?.markPx ?? "0",
          prevDayPx: ctxs[i]?.prevDayPx ?? "0",
          dayNtlVlm: ctxs[i]?.dayNtlVlm ?? "0",
          openInterest:
            ctxs[i]?.openInterest && ctxs[i]?.markPx
              ? String(Number(ctxs[i].openInterest) * Number(ctxs[i].markPx))
              : "0",
          maxLeverage: a.maxLeverage ?? 1,
        }))
        .filter((a: AssetRow) => Number(a.markPx) > 0);

      // HIP-3 — fetch metaAndAssetCtxs แยกต่างหากต่อ dex
      const hip3Rows: AssetRow[] = [];
      const seen = new Set<string>();
      for (const dex of perpDexs) {
        if (!dex || !Array.isArray(dex.assetToStreamingOiCap)) continue;

        const dexCtxRes = await fetch(`${BASE_URL}/info`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ type: "metaAndAssetCtxs", dex: dex.name }),
        })
          .then((r) => r.json())
          .catch(() => null);

        const dexCtxs = dexCtxRes?.[1] ?? [];
        const dexMeta = dexCtxRes?.[0]?.universe ?? [];

        for (const [fullCoin] of dex.assetToStreamingOiCap) {
          if (seen.has(fullCoin)) continue;
          seen.add(fullCoin);
          const parts = fullCoin.split(":");
          if (parts.length !== 2) continue;
          const [dexName, ticker] = parts;

          const idx = dexMeta.findIndex(
            (a: any) => a.name === ticker || a.name === fullCoin,
          );
          const ctx = idx !== -1 ? dexCtxs[idx] : null;
          const markPx = ctx?.markPx ?? "0";
          if (!markPx || markPx === "0") continue;

          const oiNotional = ctx?.openInterest
            ? String(Number(ctx.openInterest) * Number(markPx))
            : "0";

          hip3Rows.push({
            coin: fullCoin,
            ticker,
            dex: dexName,
            isHip3: true,
            markPx,
            prevDayPx: ctx?.prevDayPx ?? "0",
            dayNtlVlm: ctx?.dayNtlVlm ?? "0",
            openInterest: oiNotional,
            maxLeverage: dexMeta[idx]?.maxLeverage ?? 0,
          });
        }
      }

      // เก็บ cache
      cache.perp = perps;
      cache.hip3 = hip3Rows;
      cache.ts = Date.now();

      setPerpAssets(perps);
      setHip3Assets(hip3Rows);

      // populate meta สำหรับ tabs ที่โหลดมาจาก localStorage
      const tabsToResolve = currentTabs ?? tabs
      setTabMeta((prev) => {
        const next = { ...prev }
        const allRows = [...perps, ...hip3Rows]
        for (const coin of tabsToResolve) {
          if (next[coin]) continue
          const found = allRows.find((a) => a.coin === coin)
          if (found) {
            next[coin] = {
              coin: found.coin,
              ticker: found.ticker,
              dex: found.dex,
              isHip3: found.isHip3,
            }
          }
        }
        return next
      })
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (showPanel) {
      fetchAssets();
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [showPanel, fetchAssets]);

  // เพิ่ม useEffect นี้
  useEffect(() => {
    if (mounted) fetchAssets()
  }, [mounted]) // fetch ครั้งแรกตอน mount เพื่อ populate tabMeta

  // ปิด panel
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        setShowPanel(false);
        setSearch("");
      }
    };
    if (showPanel) document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [showPanel]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setShowPanel(false);
        setSearch("");
      }
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, []);

  // reset dex filter เมื่อเปลี่ยน tab
  useEffect(() => {
    setActiveDex("all");
  }, [activeTab]);

  const handleSelect = (coin: string) => {
    if (!tabs.includes(coin)) setTabs((prev) => [...prev, coin])

    const found =
      perpAssets.find((a) => a.coin === coin) ??
      hip3Assets.find((a) => a.coin === coin)

    if (found) {
      setTabMeta((prev) => ({
        ...prev,
        [coin]: {
          coin: found.coin,
          ticker: found.ticker,
          dex: found.dex,
          isHip3: found.isHip3,
        },
      }))
    }

    onSelect(coin)
    setShowPanel(false)
    setSearch("")
  };

  const handleRemove = (coin: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const next = tabs.filter((t) => t !== coin);
    setTabs(next);
    if (selected === coin) onSelect(next[0] ?? "BTC");
  };

  const handleSort = (key: SortKey) => {
    if (sortKey === key) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else {
      setSortKey(key);
      setSortDir("desc");
    }
  };

  // dex list สำหรับ HIP-3
  const dexList = [
    "all",
    ...Array.from(new Set(hip3Assets.map((a) => a.dex))).sort(),
  ];

  // filter + sort
  const currentAssets = activeTab === "perp" ? perpAssets : hip3Assets;
  let filtered = currentAssets.filter(
    (a) =>
      (a.coin.toLowerCase().includes(search.toLowerCase()) ||
        a.ticker.toLowerCase().includes(search.toLowerCase())) &&
      (activeTab === "perp" || activeDex === "all" || a.dex === activeDex),
  );

  // sort
  filtered = [...filtered].sort((a, b) => {
    let va: number, vb: number;
    if (sortKey === "ticker") {
      return sortDir === "asc"
        ? a.ticker.localeCompare(b.ticker)
        : b.ticker.localeCompare(a.ticker);
    }
    if (sortKey === "change") {
      const ca =
        Number(a.markPx) && Number(a.prevDayPx)
          ? (Number(a.markPx) - Number(a.prevDayPx)) / Number(a.prevDayPx)
          : -999;
      const cb =
        Number(b.markPx) && Number(b.prevDayPx)
          ? (Number(b.markPx) - Number(b.prevDayPx)) / Number(b.prevDayPx)
          : -999;
      return sortDir === "asc" ? ca - cb : cb - ca;
    }
    va = Number(a[sortKey as keyof AssetRow]);
    vb = Number(b[sortKey as keyof AssetRow]);
    return sortDir === "asc" ? va - vb : vb - va;
  });

  const SortIcon = ({ col }: { col: SortKey }) => {
    if (sortKey !== col)
      return <span className="text-text-faint ml-0.5">↕</span>;
    return (
      <span className="text-text-primary ml-0.5">
        {sortDir === "asc" ? "↑" : "↓"}
      </span>
    );
  };

  const ThBtn = ({
    col,
    label,
    right = true,
  }: {
    col: SortKey;
    label: string;
    right?: boolean;
  }) => (
    <th
      className={clsx(
        "px-4 py-2 text-text-muted font-medium cursor-pointer hover:text-text-primary select-none",
        right ? "text-right" : "text-left",
      )}
      onClick={() => handleSort(col)}
    >
      {label}
      <SortIcon col={col} />
    </th>
  );

  // cache age indicator
  const cacheAge = cache.ts ? Math.round((Date.now() - cache.ts) / 1000) : null;

  return (
    <>
      {/* Tab bar */}
      <div className="flex items-center gap-1 px-3 py-2 border-b border-border bg-bg-primary overflow-x-auto">
        {tabs.map((coin) => {
          const meta = tabMeta[coin]

          return (
            <button
              key={coin}
              onClick={() => onSelect(coin)}
              className={clsx(
                "group flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold shrink-0 transition-colors",
                selected === coin
                  ? "bg-bg-tertiary text-text-primary"
                  : "text-text-muted hover:text-text-primary hover:bg-bg-secondary",
              )}
            >
              {meta ? (
                <CoinImage
                  src={getCoinImageUrl(meta.ticker, meta.isHip3, meta.dex)}
                  alt={meta.ticker}
                  size={16}
                  className="w-4 h-4 rounded-full shrink-0"
                />
              ) : (
                <span
                  className="w-4 h-4 rounded-full flex items-center justify-center text-white font-bold shrink-0"
                  style={{ backgroundColor: getLoadingColor(coin), fontSize: "7px" }}
                >
                  {/* {getIcon(coin)} */}
                </span>
              )}

              {coin.includes(":") ? coin.split(":")[1] : coin}

              {tabs.length > 1 && (
                <span
                  onClick={(e) => handleRemove(coin, e)}
                  className="ml-0.5 opacity-0 group-hover:opacity-60 hover:!opacity-100 text-text-muted hover:text-down transition-opacity leading-none"
                >
                  ×
                </span>
              )}
            </button>
          )
        })}
        <button
          onClick={() => setShowPanel(true)}
          className="w-7 h-7 flex items-center justify-center rounded-lg text-sm font-bold shrink-0 text-text-muted hover:text-text-primary hover:bg-bg-secondary transition-colors"
        >
          +
        </button>
      </div>

      {/* Modal */}
      {showPanel && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 bg-black/30">
          <div
            ref={panelRef}
            className="w-full max-w-3xl bg-white rounded-2xl shadow-2xl border border-border overflow-hidden flex flex-col"
            style={{ maxHeight: "78vh" }}
          >
            {/* Search */}
            <div className="flex items-center gap-3 px-4 py-3 border-b border-border">
              <svg
                className="w-4 h-4 text-text-muted shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              <input
                ref={inputRef}
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="ค้นหา coin..."
                className="flex-1 text-sm bg-transparent outline-none text-text-primary placeholder:text-text-faint"
              />
              {cacheAge !== null && (
                <span className="text-[10px] text-text-faint">
                  cache {cacheAge}s
                </span>
              )}
              <button
                onClick={() => {
                  cache.ts = 0; // invalidate cache ก่อน
                  fetchAssets();
                }}
                disabled={loading}
                title="รีเฟรชข้อมูล"
                className="p-1.5 rounded-lg text-text-muted hover:text-text-primary hover:bg-bg-secondary transition-colors disabled:opacity-40"
              >
                <svg
                  className={clsx("w-4 h-4", loading && "animate-spin")}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                  />
                </svg>
              </button>

              <button
                onClick={() => {
                  setShowPanel(false);
                  setSearch("");
                }}
                className="p-1.5 rounded-lg text-text-muted hover:text-text-primary hover:bg-bg-secondary transition-colors"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            {/* Tabs: Perp / HIP-3 */}
            <div className="flex gap-1 px-4 py-2 border-b border-border">
              {(["perp", "hip3"] as TabType[]).map((t) => (
                <button
                  key={t}
                  onClick={() => setActiveTab(t)}
                  className={clsx(
                    "px-3 py-1 text-xs font-semibold rounded-lg transition-colors",
                    activeTab === t
                      ? "bg-bg-tertiary text-text-primary border border-border"
                      : "text-text-muted hover:text-text-primary",
                  )}
                >
                  {t === "perp" ? "Perps" : "HIP-3"}
                </button>
              ))}
            </div>

            {/* Dex filter — เฉพาะ HIP-3 */}
            {activeTab === "hip3" && (
              <div className="flex gap-1 px-4 py-2 border-b border-border overflow-x-auto h-10 min-h-10">
                {dexList.map((d) => (
                  <button
                    key={d}
                    onClick={() => setActiveDex(d)}
                    className={clsx(
                      "px-2.5 text-[11px] font-semibold rounded-lg shrink-0 transition-colors",
                      activeDex === d
                        ? "bg-brand text-white"
                        : "text-text-muted hover:text-text-primary hover:bg-bg-secondary border border-border",
                    )}
                  >
                    {d === "all" ? "All" : d}
                  </button>
                ))}
              </div>
            )}

            {/* Table */}
            <div className="overflow-y-auto flex-1">
              {loading ? (
                <div className="flex items-center justify-center py-12 text-[11px] text-text-muted">
                  กำลังโหลด...
                </div>
              ) : (
                <table className="w-full text-[11px]">
                  <thead className="sticky top-0 bg-white border-b border-border">
                    <tr>
                      <ThBtn col="ticker" label="Symbol" right={false} />
                      <ThBtn col="markPx" label="Last Price" />
                      <ThBtn col="change" label="24h Change" />
                      <ThBtn col="dayNtlVlm" label="Volume" />
                      <ThBtn col="openInterest" label="Open Interest" />
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.length === 0 && (
                      <tr>
                        <td
                          colSpan={5}
                          className="text-center py-8 text-text-muted"
                        >
                          ไม่พบ coin
                        </td>
                      </tr>
                    )}
                    {filtered.map((a) => {
                      const change = formatChange(a.markPx, a.prevDayPx);
                      return (
                        <tr
                          key={a.coin}
                          onClick={() => handleSelect(a.coin)}
                          className={clsx(
                            "border-b border-border cursor-pointer hover:bg-bg-secondary transition-colors",
                            selected === a.coin && "bg-bg-secondary",
                          )}
                        >
                          <td className="px-4 py-2.5">
                            <div className="flex items-center gap-2">
                              <CoinImage
                                src={getCoinImageUrl(a.ticker, a.isHip3, a.dex)}
                                alt={a.ticker}
                                size={24}
                                className="w-6 h-6 rounded-full flex items-center justify-center text-white font-bold shrink-0"
                              />
                              <div className="flex items-center gap-1.5">
                                <span className="font-semibold text-text-primary">
                                  {a.ticker}
                                </span>
                                {a.maxLeverage > 0 && (
                                  <span className="text-[9px] text-text-muted bg-bg-tertiary px-1 py-0.5 rounded font-mono">
                                    {a.maxLeverage}×
                                  </span>
                                )}
                                {a.isHip3 && (
                                  <span className="text-[9px] text-brand bg-blue-50 px-1 py-0.5 rounded">
                                    {a.dex}
                                  </span>
                                )}
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-2.5 text-right font-mono text-text-primary">
                            {fmtPrice(a.markPx)}
                          </td>
                          <td className="px-4 py-2.5 text-right font-mono">
                            {Number(a.prevDayPx) > 0 ? (
                              <span
                                className={
                                  change.positive ? "text-up" : "text-down"
                                }
                              >
                                {change.abs} / {change.pct}
                              </span>
                            ) : (
                              <span className="text-text-muted">—</span>
                            )}
                          </td>
                          <td className="px-4 py-2.5 text-right font-mono text-text-secondary">
                            {fmtVol(a.dayNtlVlm)}
                          </td>
                          <td className="px-4 py-2.5 text-right font-mono text-text-secondary">
                            {fmtVol(a.openInterest)}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              )}
            </div>

            {/* Footer */}
            <div className="px-4 py-2 border-t border-border flex items-center justify-between text-[10px] text-text-muted">
              <div className="flex gap-4">
                <span>กดเพื่อเพิ่ม / เปลี่ยน coin</span>
                <span>Esc ปิด</span>
              </div>
              <span>{filtered.length} รายการ</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
