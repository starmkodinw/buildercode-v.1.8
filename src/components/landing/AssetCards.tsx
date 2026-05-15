import { fetchAllMids } from "@/lib/hl/client"
import Link from "next/link"
import type { Locale } from "@/lib/translations/coins"
import CoinImage from "@/components/CoinImage"

const assetTranslations = {
  th: {
    sectionTitle: "สินทรัพย์ที่เทรดได้",
    sectionMore: "และอีก 200+ รายการ",
    categories: {
      crypto:    "คริปโต",
      commodity: "โภคภัณฑ์",
      stock:     "หุ้นสหรัฐ",
      index:     "ดัชนี",
    },
  },
  en: {
    sectionTitle: "Tradable Assets",
    sectionMore: "and 200+ more",
    categories: {
      crypto:    "Crypto",
      commodity: "Commodity",
      stock:     "US Stock",
      index:     "Index",
    },
  },
  lo: {
    sectionTitle: "ຊັບສິນທີ່ສາມາດເທຣດໄດ້",
    sectionMore: "ແລະ 200+ ລາຍການ",
    categories: {
      crypto:    "ຄຣິບໂຕ",
      commodity: "ສິນຄ້າ",
      stock:     "ຫຸ້ນສະຫະລັດ",
      index:     "ດັດຊະນີ",
    },
  },
}

const ASSETS = [
  { key: "BTC",      label: "Bitcoin", category: "crypto",    icon: "₿",  bg: "#f7931a", glow: "#f7931a", slug: "btc", url: "https://app.hyperliquid.xyz/coins/BTC.svg"    },
  { key: "ETH",      label: "Ethereum",category: "crypto",    icon: "Ξ",  bg: "#627eea", glow: "#627eea", slug: "eth", url: "https://app.hyperliquid.xyz/coins/ETH.svg"    },
  { key: "PAXG",     label: "ทองคำ",   category: "commodity", icon: "Au", bg: "#d4a017", glow: "#d4a017", slug: "paxg", url: "https://app.hyperliquid.xyz/coins/xyz:GOLD.svg"   },
  { key: "xyz:NVDA", label: "NVDA",    category: "stock",     icon: "N",  bg: "#76b900", glow: "#76b900", slug: "nvda", url: "https://app.hyperliquid.xyz/coins/xyz:NVDA.svg"   },
  { key: "WTIOIL",   label: "น้ำมัน",  category: "commodity", icon: "🛢", bg: "#78716c", glow: "#78716c", slug: "cl", url: "https://app.hyperliquid.xyz/coins/xyz:CL.svg"     },
  { key: "SPX",      label: "S&P 500", category: "index",     icon: "S",  bg: "#3b82f6", glow: "#3b82f6", slug: "sp500", url: "https://app.hyperliquid.xyz/coins/xyz:SP500.svg"  },
]

// label ตาม locale แยกต่างหาก
const assetLabels: Record<string, Record<Locale, string>> = {
  BTC:       { th: "Bitcoin",  en: "Bitcoin",  lo: "Bitcoin"  },
  ETH:       { th: "Ethereum", en: "Ethereum", lo: "Ethereum" },
  PAXG:      { th: "ทองคำ",    en: "Gold",     lo: "ທອງຄຳ"    },
  "xyz:NVDA":{ th: "NVDA",     en: "NVDA",     lo: "NVDA"     },
  WTIOIL:    { th: "น้ำมัน",   en: "Oil",      lo: "ນ້ຳມັນ"   },
  SPX:       { th: "S&P 500",  en: "S&P 500",  lo: "S&P 500"  },
}

export default async function AssetCards({ locale = "th" }: { locale?: Locale }) {
  const mids = await fetchAllMids()
  const t = assetTranslations[locale]
  const base = locale === "th" ? "" : `/${locale}`

  return (
    <section className="px-8 pb-16">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-sm font-semibold text-white/40 tracking-widest uppercase">
          {t.sectionTitle}
        </h2>
        <Link 
          href={`${base}/coins`}
          className="text-xs text-white/40 hover:text-blue-400 transition-colors"
        >
          {t.sectionMore}
        </Link>
      </div>

      <div className="grid grid-cols-3 md:grid-cols-3 gap-3">
        {ASSETS.map((asset, i) => {
          const price = mids[asset.key]
          const label = assetLabels[asset.key]?.[locale] ?? asset.label
          const category = t.categories[asset.category as keyof typeof t.categories]

          return (
            <Link href={`${base}/coins/${asset.slug}`} key={asset.key}>
              <div
                className="group relative rounded-2xl border border-white/8
                           bg-white/[0.03] backdrop-blur-sm p-4
                           hover:border-white/15 hover:bg-white/[0.06]
                           transition-all duration-300 overflow-hidden
                           animate-fadeUp cursor-pointer"
                style={{ animationDelay: `${0.05 * i}s`, opacity: 0 }}
              >
                {/* Glow on hover */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{ background: `radial-gradient(ellipse at top left, ${asset.glow}10, transparent 70%)` }}
                />

                <div className="relative flex items-center gap-3">
                   <CoinImage
                    src={asset.url}
                    alt={asset.label}
                    size={36}
                    className="w-9 h-9 rounded-xl flex items-center justify-center text-white text-sm font-bold shrink-0 shadow-lg"
                  />
                  <div>
                    <div className="text-sm font-bold text-white">{label}</div>
                    <div className="text-[10px] text-white/35">{category}</div>
                  </div>
                </div>

                {i < 3 && price && (
                  <div className="text-sm font-mono font-semibold text-white/90 mt-3">
                    ${Number(price).toLocaleString()}
                  </div>
                )}

                {/* Bottom shimmer */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ background: `linear-gradient(90deg, transparent, ${asset.glow}60, transparent)` }}
                />
              </div>
            </Link>
          )
        })}
      </div>
    </section>
  )
}