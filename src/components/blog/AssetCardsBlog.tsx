import { fetchAllMids } from "@/lib/hl/client";
import Link from "next/link";
import CoinImage from "@/components/CoinImage"

const ASSETS = [
  {
    key: "BTC",
    label: "Bitcoin",
    category: "Cryptocurrency",
    icon: "₿",
    bg: "#f7931a",
    glow: "#f7931a",
    url: "/coins/BTC",
    img: "https://app.hyperliquid.xyz/coins/BTC.svg",
  },
  {
    key: "ETH",
    label: "Ethereum",
    category: "Cryptocurrency",
    icon: "Ξ",
    bg: "#627eea",
    glow: "#627eea",
    url: "/coins/ETH",
    img: "https://app.hyperliquid.xyz/coins/ETH.svg",
  },
  {
    key: "PAXG",
    label: "GOLD",
    category: "Commodities",
    icon: "Au",
    bg: "#d4a017",
    glow: "#d4a017",
    url: "/coins/PAXG",
    img: "https://app.hyperliquid.xyz/coins/xyz:GOLD.svg",
  },
  {
    key: "xyz:NVDA",
    label: "NVDA",
    category: "Stocks",
    icon: "N",
    bg: "#76b900",
    glow: "#76b900",
    url: "/coins/NVDA",
    img: "https://app.hyperliquid.xyz/coins/xyz:NVDA.svg",
  },
  {
    key: "WTIOIL",
    label: "น้ำมัน WTI",
    category: "Commodities",
    icon: "🛢",
    bg: "#78716c",
    glow: "#78716c",
    url: "/coins/cl",
    img: "https://app.hyperliquid.xyz/coins/xyz:CL.svg",
  },
  {
    key: "SPX",
    label: "S&P 500",
    category: "Indices",
    icon: "S",
    bg: "#3b82f6",
    glow: "#3b82f6",
    url: "/coins/sp500",
    img: "https://app.hyperliquid.xyz/coins/xyz:SP500.svg",
  },
];

export default async function AssetCards() {
  const mids = await fetchAllMids();

  return (
    <section className="mt-6">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-sm font-semibold text-white/60 tracking-widest uppercase">
          วิธีเทรด
        </h2>
        <span className="text-[11px] text-blue-400/60">และอีก 200+ รายการ</span>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {ASSETS.map((asset, i) => {
          const price = mids[asset.key];
          return (
            <Link href={asset.url} key={asset.key}>
              <div
                key={asset.key}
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
                  style={{
                    background: `radial-gradient(ellipse at top left, ${asset.glow}10, transparent 70%)`,
                  }}
                />

                <div className="relative flex items-center gap-3">
                  <CoinImage
                    src={asset.img}
                    alt={asset.label}
                    size={36}
                    className="w-9 h-9 rounded-xl flex items-center justify-center text-white text-sm font-bold shrink-0 shadow-lg"
                  />
                  <div>
                    <div className="text-sm font-bold text-white">
                      {asset.label}
                    </div>
                    <div className="text-[10px] text-white/35">
                      {asset.category}
                    </div>
                  </div>
                </div>

                {i < 3 && (
                  <>
                    {price && (
                      <div className="text-sm font-mono font-semibold text-white/90 mt-3">
                        ${Number(price).toLocaleString()}
                      </div>
                    )}
                  </>
                )}

                {/* Bottom shimmer line */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${asset.glow}60, transparent)`,
                  }}
                />
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
