"use client"

import { useState } from "react"
import Link from "next/link"
import CoinImage from "@/components/CoinImage"
import { getCoinImageUrl } from "@/lib/coins"
import type { CoinMeta } from "@/lib/coins"

const PREVIEW_COUNT = 12

const CATEGORY_COVER: Record<string, string> = {
  Cryptocurrency:         "/coins-hub/crypto.webp",
  "US Stocks (HIP-3)":   "/coins-hub/stocks.webp",
  Commodities:            "/coins-hub/commodities.webp",
  "Stock Index (HIP-3)": "/coins-hub/indices.webp",
  "Forex (HIP-3)":       "/coins-hub/forex.webp",
}

const T = {
  th: { items: "รายการ", showAll: (n: number) => `ดูทั้งหมด ${n} รายการ ↓`, showLess: "แสดงน้อยลง ↑", empty: "ไม่มีรายการ" },
  en: { items: "assets",  showAll: (n: number) => `Show all ${n} assets ↓`,   showLess: "Show less ↑",    empty: "No assets found" },
  lo: { items: "ລາຍການ", showAll: (n: number) => `ເບິ່ງທັງໝົດ ${n} ລາຍການ ↓`, showLess: "ສະແດງໜ້ອຍລົງ ↑", empty: "ບໍ່ມີລາຍການ" },
}

interface CoinDataItem {
  key: string
  coin: CoinMeta
  price: string | null
}

interface Props {
  coinData: CoinDataItem[]
  category: string
  locale?: string
}

export default function CoinList({ coinData, category, locale = "th" }: Props) {
  const t = T[locale as keyof typeof T] ?? T.th
  const [showAll, setShowAll] = useState(false)

  const coverImage = CATEGORY_COVER[category]
  const displayed = showAll ? coinData : coinData.slice(0, PREVIEW_COUNT)
  const showDex = coinData.some((d) => d.coin.isHip3)

  return (
    <div className="rounded-2xl border border-white/8 bg-white/[0.015] overflow-hidden">

      {/* Cover image */}
      {coverImage && (
        <div className="relative w-full overflow-hidden border-b border-white/8" style={{ aspectRatio: "3/1" }}>
          <img src={coverImage} alt={category} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#080c14]/90 via-[#080c14]/0 to-transparent" />
          <div className="absolute inset-0 flex items-center px-8">
            <div>
              <h2 className="text-lg font-black text-white">{category}</h2>
              <p className="text-xs text-white/60 mt-0.5">{coinData.length} {t.items}</p>
            </div>
          </div>
        </div>
      )}

      {/* Plain header (no cover) */}
      {!coverImage && (
        <div className="px-5 py-3 border-b border-white/8 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
            <span className="text-xs font-bold text-white">{category}</span>
          </div>
          <span className="text-[10px] text-white/30">{coinData.length} {t.items}</span>
        </div>
      )}

      {/* Grid */}
      <div className="p-4">
        {displayed.length === 0 ? (
          <p className="text-xs text-white/25 py-8 text-center">{t.empty}</p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
            {displayed.map(({ key, coin, price }) => (
              <Link
                key={key}
                href={`${locale.toLowerCase() == "th" ? "" : `/${locale}`}/coins/${key.toLowerCase()}`}
                className="group relative rounded-xl border border-white/8 bg-white/[0.02]
                           hover:border-white/20 hover:bg-white/[0.05]
                           p-3 overflow-hidden transition-all duration-200"
              >
                <div className="flex items-center gap-2 mb-2">
                  <CoinImage src={getCoinImageUrl(key, coin)} alt={coin.nameEn} size={24}
                    className="w-6 h-6 rounded-full shrink-0" />
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-white truncate">
                      {key.includes(":") ? key.split(":")[1] : key}
                    </div>
                    <div className="text-[9px] text-white/30 truncate">{coin.nameTh}</div>
                  </div>
                </div>
                {price && <div className="text-xs font-mono font-semibold text-white/80">${price}</div>}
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
        )}

        {coinData.length > PREVIEW_COUNT && (
          <div className="mt-4 text-center">
            <button
              onClick={() => setShowAll(!showAll)}
              className="px-5 py-2 rounded-xl text-xs font-semibold border border-white/10 text-white/50
                         hover:border-white/20 hover:text-white/80 transition-all duration-200"
            >
              {showAll ? t.showLess : t.showAll(coinData.length)}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}