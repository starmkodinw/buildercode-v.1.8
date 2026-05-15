"use client"

import { useState, useEffect, useCallback } from "react"
import { fetchLiveMarkets, fetchCandles, fetchL2Book, parseCandlePoints, LiveMarket, CandlePoint, L2Book } from "@/lib/hl/predict"

export function usePredictMarket(slug: string) {
  const [market, setMarket]     = useState<LiveMarket | null>(null)
  const [candles, setCandles]   = useState<CandlePoint[]>([])
  const [orderbook, setOrderbook] = useState<L2Book | null>(null)
  const [loading, setLoading]   = useState(true)
  const [error, setError]       = useState<string | null>(null)

  const load = useCallback(async () => {
    try {
      setError(null)
      const all   = await fetchLiveMarkets()
      const found = all.find((m) => m.slug === slug)
      if (!found) { setError("ไม่พบ market นี้"); return }
      setMarket(found)

      // fetch candles + orderbook พร้อมกัน
      const [rawCandles, book] = await Promise.all([
        fetchCandles(found.coin, "1h", 7 * 24 * 60 * 60 * 1000),
        fetchL2Book(found.coin),
      ])
      setCandles(parseCandlePoints(rawCandles))
      setOrderbook(book)
    } catch (e) {
      setError(e instanceof Error ? e.message : "โหลดข้อมูลไม่สำเร็จ")
    } finally {
      setLoading(false)
    }
  }, [slug])

  useEffect(() => {
    load()
    const id = setInterval(load, 15_000)  // orderbook poll ถี่กว่า 15s
    return () => clearInterval(id)
  }, [load])

  return { market, candles, orderbook, loading, error, refetch: load }
}