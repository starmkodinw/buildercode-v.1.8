export type MarketCategory = "all" | "crypto" | "sports" | "politics" | "other"
export type MarketStatus   = "open" | "closed" | "resolved"

export interface PredictMarket {
  id: string
  slug: string
  title: string
  titleTh: string
  descriptionTh?: string
  category: MarketCategory
  status: MarketStatus
  yesPrice: number
  noPrice: number
  volume24h: number
  totalVolume: number
  liquidity?: number
  endDate: string
  resolutionSource?: string
  openOrders?: number
  trades24h?: number
  sideNames?: [string, string]   // ← ใหม่: ["Hypurr", "Usain Bolt"] หรือ ["Yes", "No"]
  underlying?: string            // ← ใหม่: "BTC", "HYPE"
  targetPrice?: number           // ← ใหม่
  period?: string                // ← ใหม่: "1d", "15m"
}

export interface PredictPosition {
  marketId: string
  marketTitle: string
  marketTitleTh: string
  marketSlug: string
  side: "yes" | "no"
  shares: number
  avgPrice: number
  currentPrice: number
  pnl: number
  pnlPct: number
}

// Mock orderbook entry
export interface OrderbookEntry {
  price: number
  size: number
}