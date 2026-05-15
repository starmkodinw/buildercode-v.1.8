import { PredictMarket } from "@/types/predict"
import { MarketCard } from "./MarketCard"

interface Props {
  markets: PredictMarket[]
  onBet: (market: PredictMarket, side: "yes" | "no") => void
}

export function MarketGrid({ markets, onBet }: Props) {
  if (markets.length === 0) {
    return (
      <div className="text-center text-text-muted text-sm py-20">
        ไม่มี market ในหมวดนี้
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {markets.map((m) => (
        <MarketCard key={m.id} market={m} onBet={onBet} />
      ))}
    </div>
  )
}