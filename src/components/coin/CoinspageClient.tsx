"use client"

import { useRef } from "react"
import CategoryCards from "@/components/coin/CategoryCards"
import CoinsGrid, { type CoinsGridHandle } from "@/components/coin/CoinsGrid"
import type { CoinMeta } from "@/lib/coins"

interface CoinDataItem {
  key: string
  coin: CoinMeta
  price: string | null
}

interface Props {
  coinData: CoinDataItem[]
  locale?: string
}

export default function CoinsPageClient({ coinData, locale = "th" }: Props) {
  const gridRef = useRef<CoinsGridHandle>(null)

  return (
    <>
      <CategoryCards
        locale={locale}
        onSelectCategory={(cat) => gridRef.current?.selectCategory(cat)}
      />
      <CoinsGrid ref={gridRef} coinData={coinData} locale={locale} />
    </>
  )
}