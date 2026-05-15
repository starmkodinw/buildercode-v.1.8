"use client"

import Link from "next/link"
import { COIN_INFO_EN } from "@/lib/coins"

function categoryToSlug(cat: string) {
  return encodeURIComponent(cat.toLowerCase())
}

const T = {
  th: { perpsDesc: "สินทรัพย์หลักบน Hyperliquid", hip3Desc: "สินทรัพย์จาก DEX พาร์ทเนอร์", items: "รายการ" },
  en: { perpsDesc: "Core assets on Hyperliquid",   hip3Desc: "Assets from DEX partners",      items: "assets"   },
  lo: { perpsDesc: "ຊັບສິນຫຼັກໃນ Hyperliquid",     hip3Desc: "ຊັບສິນຈາກ DEX ພາດເນີ",          items: "ລາຍການ"   },
}

interface Props {
  currentCategory: string
  locale?: string
  base?: string // "/", "/en", "/lo"
}

export default function CategoryNav({ currentCategory, locale = "th", base = "" }: Props) {
  const t = T[locale as keyof typeof T] ?? T.th

  const allCoins = Object.values(COIN_INFO_EN)
  const perpsCategories = Array.from(new Set(allCoins.filter((c) => !c.isHip3).map((c) => c.category.toLowerCase()))).sort()
  const hip3Categories  = Array.from(new Set(allCoins.filter((c) =>  c.isHip3).map((c) => c.category.toLowerCase()))).sort()

  const perpCounts = Object.fromEntries(
    perpsCategories.map((cat) => [cat, allCoins.filter((c) => !c.isHip3 && c.category.toLowerCase() === cat.toLowerCase()).length])
  )
  const hip3Counts = Object.fromEntries(
    hip3Categories.map((cat) => [cat, allCoins.filter((c) => c.isHip3 && c.category.toLowerCase() === cat.toLowerCase()).length])
  )

  const TabLink = ({ cat, isHip3 }: { cat: string; isHip3: boolean }) => {
    const isActive = cat.toLowerCase() === currentCategory.toLowerCase()
    const count = isHip3 ? hip3Counts[cat] : perpCounts[cat]
    return (
      <Link
        href={`${base}/coins/category/${categoryToSlug(cat)}`}
        className="px-2.5 py-1 text-[10px] font-semibold rounded-lg border transition-all duration-150"
        style={
          isActive
            ? isHip3
              ? { background: "#3b82f620", borderColor: "#3b82f640", color: "#3b82f6" }
              : { background: "rgba(255,255,255,0.12)", borderColor: "rgba(255,255,255,0.25)", color: "rgba(255,255,255,0.9)" }
            : { borderColor: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.35)" }
        }
      >
        {cat} <span style={{ opacity: 0.5 }}>({count})</span>
      </Link>
    )
  }

  return (
    <div className="flex gap-3 mb-4">

      {/* Perps panel */}
      <div className={`flex-1 min-w-0 rounded-2xl border overflow-hidden
        ${perpsCategories.includes(currentCategory)
          ? "border-white/20 bg-white/[0.04]"
          : "border-white/8 bg-white/[0.015]"}`}
      >
        <div className="px-4 pt-4 pb-3 border-b border-white/8">
          <div className="flex items-center justify-between mb-0.5">
            <span className="text-sm font-black text-white">Perps</span>
            <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-lg border
              ${perpsCategories.includes(currentCategory)
                ? "text-white/70 border-white/20 bg-white/8"
                : "text-white/30 border-white/10"}`}>
              {perpsCategories.length} categories
            </span>
          </div>
          <p className="text-[10px] text-white/35">{t.perpsDesc}</p>
        </div>
        <div className="px-4 py-3 flex flex-wrap gap-1.5">
          {perpsCategories.map((cat) => (
            <TabLink key={cat} cat={cat} isHip3={false} />
          ))}
        </div>
      </div>

      {/* HIP-3 panel */}
      {hip3Categories.length > 0 && (
        <div className={`flex-1 min-w-0 rounded-2xl border overflow-hidden
          ${hip3Categories.includes(currentCategory)
            ? "border-blue-500/30 bg-blue-500/5"
            : "border-white/8 bg-white/[0.015]"}`}
        >
          <div
            className="px-4 pt-4 pb-3 border-b border-white/8"
            style={{ background: hip3Categories.includes(currentCategory) ? "linear-gradient(135deg,#3b82f615,transparent)" : undefined }}
          >
            <div className="flex items-center justify-between mb-0.5">
              <span className="text-sm font-black text-white">HIP-3</span>
              <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-lg border
                ${hip3Categories.includes(currentCategory)
                  ? "text-blue-300 border-blue-500/30 bg-blue-500/10"
                  : "text-white/30 border-white/10"}`}>
                {hip3Categories.length} categories
              </span>
            </div>
            <p className="text-[10px] text-white/35">{t.hip3Desc}</p>
          </div>
          <div className="px-4 py-3 flex flex-wrap gap-1.5">
            {hip3Categories.map((cat) => (
              <TabLink key={cat} cat={cat} isHip3={true} />
            ))}
          </div>
        </div>
      )}

    </div>
  )
}