"use client"

const CATEGORIES = [
  { cat: "all",                label: { th: "คริปโต",    en: "Crypto",      lo: "ຄຣິບໂຕ"    }, color: "#f7931a", coverImage: "/coins-hub/crypto.webp" },
  { cat: "US Stocks (HIP-3)", label: { th: "หุ้นสหรัฐ", en: "US Stocks",   lo: "ຫຸ້ນສະຫະລັດ" }, color: "#3b82f6", coverImage: "/coins-hub/stocks.webp" },
  { cat: "Commodities",       label: { th: "โภคภัณฑ์",  en: "Commodities", lo: "ສິນຄ້າໂພຄະພັນ" }, color: "#f59e0b", coverImage: "/coins-hub/commodities.webp" },
  { cat: "Stock Index (HIP-3)", label: { th: "ดัชนี",   en: "Indices",     lo: "ດັດຊະນີ"    }, color: "#8b5cf6", coverImage: "/coins-hub/indices.webp" },
  { cat: "Forex (HIP-3)",     label: { th: "Forex",     en: "Forex",       lo: "Forex"      }, color: "#22c55e", coverImage: "/coins-hub/forex.webp" },
]

const SEE_MORE: Record<string, string> = {
  th: "ดูรายการ →",
  en: "View assets →",
  lo: "ເບິ່ງລາຍການ →",
}

interface Props {
  onSelectCategory: (cat: string) => void
  locale?: string
}

export default function CategoryCards({ onSelectCategory, locale = "th" }: Props) {
  const lang = (locale === "en" || locale === "lo") ? locale : "th"

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-6">
      {CATEGORIES.map(({ cat, label, color, coverImage }) => (
        <button
          key={cat}
          onClick={() => onSelectCategory(cat)}
          className="group relative rounded-2xl border border-white/8 bg-white/[0.02]
                     hover:border-white/15 hover:bg-white/[0.05]
                     p-4 overflow-hidden transition-all duration-300 text-left"
        >
          {/* Background image */}
          {coverImage && (
            <div className="absolute inset-0">
              <img src={coverImage} alt={label[lang]} className="w-full h-full object-cover opacity-75 group-hover:opacity-30 transition-opacity duration-300" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080c14]/80 via-[#080c14]/40 to-transparent" />
            </div>
          )}

          {/* hover gradient */}
          <div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
            style={{ background: `radial-gradient(ellipse at top left, ${color}15, transparent 70%)` }}
          />
          {/* bottom accent line */}
          <div
            className="absolute bottom-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity"
            style={{ background: `linear-gradient(90deg, transparent, ${color}60, transparent)` }}
          />

          {/* spacer */}
          <div className="relative w-10 h-10" />

          <div className="relative text-sm font-bold text-white mb-0.5">{label[lang]}</div>
          <div className="relative text-[10px] text-white/30">{SEE_MORE[lang]}</div>
        </button>
      ))}
    </div>
  )
}