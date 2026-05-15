"use client";

import { useState, useImperativeHandle, forwardRef, useRef } from "react";
import Link from "next/link";
import CoinImage from "@/components/CoinImage";
import { getCoinImageUrl } from "@/lib/coins";
import type { CoinMeta } from "@/lib/coins";

const PREVIEW_COUNT = 12;

const CATEGORY_COVER: Record<string, string> = {
  all: "/coins-hub/crypto.webp",
  "US Stocks (HIP-3)": "/coins-hub/stocks.webp",
  Commodities: "/coins-hub/commodities.webp",
  "Stock Index (HIP-3)": "/coins-hub/indices.webp",
  "Forex (HIP-3)": "/coins-hub/forex.webp",
};

// ── i18n strings ──────────────────────────────────────────────
const T = {
  th: {
    allAssets: "สินทรัพย์ทั้งหมด",
    items: "รายการ",
    perpsDesc: "สินทรัพย์หลักบน Hyperliquid",
    hip3Desc: "สินทรัพย์จาก DEX พาร์ทเนอร์",
    all: "ทั้งหมด",
    showAll: (n: number) => `ดูทั้งหมด ${n} รายการ ↓`,
    showLess: "แสดงน้อยลง ↑",
    empty: "ไม่มีรายการ",
  },
  en: {
    allAssets: "All Assets",
    items: "assets",
    perpsDesc: "Core assets on Hyperliquid",
    hip3Desc: "Assets from DEX partners",
    all: "All",
    showAll: (n: number) => `Show all ${n} assets ↓`,
    showLess: "Show less ↑",
    empty: "No assets found",
  },
  lo: {
    allAssets: "ຊັບສິນທັງໝົດ",
    items: "ລາຍການ",
    perpsDesc: "ຊັບສິນຫຼັກໃນ Hyperliquid",
    hip3Desc: "ຊັບສິນຈາກ DEX ພາດເນີ",
    all: "ທັງໝົດ",
    showAll: (n: number) => `ເບິ່ງທັງໝົດ ${n} ລາຍການ ↓`,
    showLess: "ສະແດງໜ້ອຍລົງ ↑",
    empty: "ບໍ່ມີລາຍການ",
  },
};

interface CoinDataItem {
  key: string;
  coin: CoinMeta;
  price: string | null;
}

export interface CoinsGridHandle {
  selectCategory: (cat: string) => void;
}

// ── Category tab bar ──────────────────────────────────────────
function CategoryTabs({
  categories,
  counts,
  active,
  onSelect,
  accentColor,
  isActivePanel,
  labelAll,
}: {
  categories: string[];
  counts: Record<string, number>;
  active: string;
  onSelect: (cat: string) => void;
  accentColor: string;
  isActivePanel: boolean;
  labelAll: string;
}) {
  const activeStyle = {
    background: `${accentColor}20`,
    borderColor: `${accentColor}40`,
    color: accentColor,
  };
  const inactiveStyle = {
    borderColor: "rgba(255,255,255,0.08)",
    color: "rgba(255,255,255,0.35)",
  };
  const dimStyle = {
    borderColor: "rgba(255,255,255,0.05)",
    color: "rgba(255,255,255,0.18)",
  };

  return (
    <div className="flex flex-wrap gap-1.5">
      <button
        onClick={() => onSelect("all")}
        className="px-2.5 py-1 text-[10px] font-semibold rounded-lg border transition-all duration-150"
        style={
          isActivePanel && active === "all"
            ? activeStyle
            : isActivePanel
              ? inactiveStyle
              : dimStyle
        }
      >
        {labelAll}
      </button>
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onSelect(cat)}
          className="px-2.5 py-1 text-[10px] font-semibold rounded-lg border transition-all duration-150"
          style={
            isActivePanel && active === cat
              ? activeStyle
              : isActivePanel
                ? inactiveStyle
                : dimStyle
          }
        >
          {cat} <span style={{ opacity: 0.5 }}>({counts[cat]})</span>
        </button>
      ))}
    </div>
  );
}

// ── Coin card grid ────────────────────────────────────────────
function CoinCardGrid({
  items,
  showDex = false,
  emptyText,
  locale,
}: {
  items: CoinDataItem[];
  showDex?: boolean;
  emptyText: string;
  locale: string;
}) {
  if (items.length === 0)
    return (
      <p className="text-xs text-white/25 py-8 text-center">{emptyText}</p>
    );

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
      {items.map(({ key, coin, price }) => (
        <Link
          key={key}
          href={`${locale.toLowerCase() == "th" ? "" : `/${locale}`}/coins/${key.toLowerCase()}`}
          className="group relative rounded-xl border border-white/8 bg-white/[0.02]
                     hover:border-white/20 hover:bg-white/[0.05]
                     p-3 overflow-hidden transition-all duration-200"
        >
          <div className="flex items-center gap-2 mb-2">
            <CoinImage
              src={getCoinImageUrl(key, coin)}
              alt={coin.nameEn}
              size={24}
              className="w-6 h-6 rounded-full shrink-0"
            />
            <div className="min-w-0">
              <div className="text-xs font-bold text-white truncate">
                {key.includes(":") ? key.split(":")[1] : key}
              </div>
              <div className="text-[9px] text-white/30 truncate">
                {coin.nameTh}
              </div>
            </div>
          </div>
          {price && (
            <div className="text-xs font-mono font-semibold text-white/80">
              ${price}
            </div>
          )}
          <div className="flex items-center justify-between mt-1">
            <span className="text-[8px] text-white/25">{coin.category}</span>
            <div className="flex items-center gap-1">
              {showDex && coin.dex && (
                <span className="text-[8px] text-white/35 bg-white/5 border border-white/8 px-1 py-0.5 rounded">
                  {coin.dex}
                </span>
              )}
              {coin.isHip3 && (
                <span className="text-[8px] text-blue-300/70 bg-blue-500/10 border border-blue-500/15 px-1 py-0.5 rounded">
                  HIP-3
                </span>
              )}
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}

// ── Main (forwardRef) ─────────────────────────────────────────
const CoinsGrid = forwardRef<
  CoinsGridHandle,
  { coinData: CoinDataItem[]; locale?: string }
>(function CoinsGrid({ coinData, locale = "th" }, ref) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const t = T[locale as keyof typeof T] ?? T.th;

  const perps = coinData.filter((d) => !d.coin.isHip3);
  const hip3 = coinData.filter((d) => d.coin.isHip3);

  const perpCategories = Array.from(
    new Set(perps.map((d) => d.coin.category)),
  ).sort();
  const perpCounts = Object.fromEntries(
    perpCategories.map((c) => [
      c,
      perps.filter((d) => d.coin.category === c).length,
    ]),
  );
  const [perpCat, setPerpCat] = useState("all");

  const hip3Categories = Array.from(
    new Set(hip3.map((d) => d.coin.category)),
  ).sort();
  const hip3Counts = Object.fromEntries(
    hip3Categories.map((c) => [
      c,
      hip3.filter((d) => d.coin.category === c).length,
    ]),
  );
  const [hip3Cat, setHip3Cat] = useState("all");

  const [activePanel, setActivePanel] = useState<"perps" | "hip3">("perps");
  const [showAll, setShowAll] = useState(false);

  const categoryPanelMap: Record<string, "perps" | "hip3"> = {};
  perpCategories.forEach((c) => {
    categoryPanelMap[c] = "perps";
  });
  hip3Categories.forEach((c) => {
    categoryPanelMap[c] = "hip3";
  });

  useImperativeHandle(ref, () => ({
    selectCategory(cat: string) {
      const panel = categoryPanelMap[cat] ?? "perps";
      if (panel === "perps") setPerpCat(cat);
      else setHip3Cat(cat);
      setActivePanel(panel);
      setShowAll(false);
      setTimeout(() => {
        sectionRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 50);
    },
  }));

  const handlePerpCat = (cat: string) => {
    setPerpCat(cat);
    setActivePanel("perps");
    setShowAll(false);
  };
  const handleHip3Cat = (cat: string) => {
    setHip3Cat(cat);
    setActivePanel("hip3");
    setShowAll(false);
  };

  const filteredPerps =
    perpCat === "all"
      ? perps
      : perps.filter((d) => d.coin.category === perpCat);
  const filteredHip3 =
    hip3Cat === "all" ? hip3 : hip3.filter((d) => d.coin.category === hip3Cat);
  const activeItems = activePanel === "perps" ? filteredPerps : filteredHip3;
  const displayedItems = showAll
    ? activeItems
    : activeItems.slice(0, PREVIEW_COUNT);

  const activeCat = activePanel === "perps" ? perpCat : hip3Cat;
  const coverImage = CATEGORY_COVER[activeCat] ?? "/coins-hub/coinspage.webp";

  return (
    <div ref={sectionRef} className="space-y-4 scroll-mt-6">
      {/* Section label */}
      <div className="flex items-center gap-3">
        <h2 className="text-lg font-black text-white">{t.allAssets}</h2>
        <div className="h-px flex-1 bg-white/8" />
        <span className="text-xs text-white/30">
          {coinData.length} {t.items}
        </span>
      </div>

      {/* Row 1: Two selector panels */}
      <div className="flex gap-3">
        {/* Perps */}
        <div
          onClick={() => {
            setActivePanel("perps");
            setShowAll(false);
          }}
          className={`flex-1 min-w-0 rounded-2xl border transition-all duration-200 overflow-hidden cursor-pointer
              ${
                activePanel === "perps"
                  ? "border-white/20 bg-white/[0.04]"
                  : "border-white/8 bg-white/[0.015] hover:border-white/15"
              }`}
        >
          <div className="px-4 pt-4 pb-3 border-b border-white/8">
            <div className="flex items-center justify-between mb-0.5">
              <span className="text-sm font-black text-white">Perps</span>
              <span
                className={`text-[10px] font-semibold px-2 py-0.5 rounded-lg border
                  ${activePanel === "perps" ? "text-white/70 border-white/20 bg-white/8" : "text-white/30 border-white/10"}`}
              >
                {filteredPerps.length} {t.items}
              </span>
            </div>
            <p className="text-[10px] text-white/35">{t.perpsDesc}</p>
          </div>
          <div className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
            <CategoryTabs
              categories={perpCategories}
              counts={perpCounts}
              active={perpCat}
              onSelect={handlePerpCat}
              accentColor="rgba(255,255,255,0.8)"
              isActivePanel={activePanel === "perps"}
              labelAll={t.all}
            />
          </div>
        </div>

        {/* HIP-3 */}
        {hip3.length > 0 && (
          <div
            onClick={() => {
              setActivePanel("hip3");
              setShowAll(false);
            }}
            className={`flex-1 min-w-0 rounded-2xl border transition-all duration-200 overflow-hidden cursor-pointer
                ${
                  activePanel === "hip3"
                    ? "border-blue-500/30 bg-blue-500/5"
                    : "border-white/8 bg-white/[0.015] hover:border-white/15"
                }`}
          >
            <div
              className="px-4 pt-4 pb-3 border-b border-white/8"
              style={{
                background:
                  activePanel === "hip3"
                    ? "linear-gradient(135deg,#3b82f615,transparent)"
                    : undefined,
              }}
            >
              <div className="flex items-center justify-between mb-0.5">
                <span className="text-sm font-black text-white">HIP-3</span>
                <span
                  className={`text-[10px] font-semibold px-2 py-0.5 rounded-lg border
                    ${activePanel === "hip3" ? "text-blue-300 border-blue-500/30 bg-blue-500/10" : "text-white/30 border-white/10"}`}
                >
                  {filteredHip3.length} {t.items}
                </span>
              </div>
              <p className="text-[10px] text-white/35">{t.hip3Desc}</p>
            </div>
            <div className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
              <CategoryTabs
                categories={hip3Categories}
                counts={hip3Counts}
                active={hip3Cat}
                onSelect={handleHip3Cat}
                accentColor="#3b82f6"
                isActivePanel={activePanel === "hip3"}
                labelAll={t.all}
              />
            </div>
          </div>
        )}
      </div>

      {/* Row 2: Shared display */}
      <div className="rounded-2xl border border-white/8 bg-white/[0.015] overflow-hidden">
        {/* Cover image — always show */}
        {activeCat != "all" ? (
          <Link
            href={`${locale.toLowerCase() == "th" ? "" : `/${locale.toLowerCase()}`}/coins/category/${activeCat.toLowerCase()}`}
            className="hover:cursor-pointer"
          >
            <div
              className="relative w-full overflow-hidden border-b border-white/8"
              style={{ aspectRatio: "3/1" }}
            >
              <img
                src={coverImage}
                alt={activeCat}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#080c14]/90 via-[#080c14]/0 to-transparent" />
              <div className="absolute inset-0 flex items-center px-8">
                <div>
                  <p className="text-[10px] text-white/70 mb-1">
                    {activePanel === "perps" ? "Perps" : "HIP-3"}
                  </p>
                  <h3 className="text-lg font-black text-white">
                    {activeCat === "all" ? "Crypto" : activeCat}
                  </h3>
                  <p className="text-xs text-white/60 mt-0.5">
                    {activeItems.length} {t.items}
                  </p>
                </div>
              </div>
            </div>
          </Link>
        ) : (
          <div
            className="relative w-full overflow-hidden border-b border-white/8"
            style={{ aspectRatio: "3/1" }}
          >
            <img
              src={coverImage}
              alt={activeCat}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#080c14]/90 via-[#080c14]/0 to-transparent" />
            <div className="absolute inset-0 flex items-center px-8">
              <div>
                <p className="text-[10px] text-white/70 mb-1">
                  {activePanel === "perps" ? "Perps" : "HIP-3"}
                </p>
                <h3 className="text-lg font-black text-white">
                  {activeCat === "all" ? "Crypto" : activeCat}
                </h3>
                <p className="text-xs text-white/60 mt-0.5">
                  {activeItems.length} {t.items}
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="p-4">
          <CoinCardGrid
            items={displayedItems}
            showDex={activePanel === "hip3"}
            emptyText={t.empty}
            locale={locale}
          />
          {activeItems.length > PREVIEW_COUNT && (
            <div className="mt-4 text-center">
              <button
                onClick={() => setShowAll(!showAll)}
                className="px-5 py-2 rounded-xl text-xs font-semibold border border-white/10 text-white/50
                             hover:border-white/20 hover:text-white/80 transition-all duration-200"
              >
                {showAll ? t.showLess : t.showAll(activeItems.length)}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
});

export default CoinsGrid;
