import type { Locale } from "@/lib/translations/coins"
import { fetchAllMids } from "@/lib/hl/client";
import CoinImage from "@/components/CoinImage"

const SHOW_ASSETS = [
  { key: "BTC",      label: "BTC",    color: "#f7931a", url: "https://app.hyperliquid.xyz/coins/BTC.svg" },
  { key: "ETH",      label: "ETH",    color: "#627eea", url: "https://app.hyperliquid.xyz/coins/ETH.svg" },
  { key: "PAXG",     label: "GOLD",   color: "#d4a017", url: "https://app.hyperliquid.xyz/coins/xyz:GOLD.svg" },
  { key: "WTIOIL",   label: "OIL",    color: "#78716c", url: "https://app.hyperliquid.xyz/coins/xyz:CL.svg" },
  { key: "S&P500",      label: "S&P500", color: "#3b82f6", url: "https://app.hyperliquid.xyz/coins/xyz:SP500.svg" },
  { key: "HYPE",     label: "HYPE",   color: "#00d4aa", url: "https://app.hyperliquid.xyz/coins/HYPE.svg" },
  { key: "NVDA",      label: "NVDA",    color: "#9945ff", url: "https://app.hyperliquid.xyz/coins/xyz:NVDA.svg" },
]

export default async function TickerBar({ locale = "th" }: { locale?: Locale }) {
  const mids = await fetchAllMids()

  return (
    <div className="border-b border-white/5 bg-white/[0.02] overflow-hidden">
      <div className="flex animate-ticker whitespace-nowrap py-2">
        {[...SHOW_ASSETS, ...SHOW_ASSETS, ...SHOW_ASSETS].map((asset, i) => {
          const price = mids[asset.key]
          return (
            <div key={i} className="flex items-center gap-2 px-6 border-r border-white/5 shrink-0">
              <CoinImage
                src={asset.url}
                alt={asset.label}
                size={16}
                className="w-4 h-4 rounded-full shrink-0"
              />
              <span className="text-[11px] font-semibold text-white/60">{asset.label}</span>
              <span className="text-[11px] font-mono text-white/90">
                {price ? `$${Number(price).toLocaleString()}` : ""}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}