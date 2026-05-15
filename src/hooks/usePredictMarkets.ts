"use client"

import { useState, useEffect, useCallback } from "react"
import { fetchLiveMarkets, LiveMarket } from "@/lib/hl/predict"

const POLL_INTERVAL = 30_000 // 30s

export function usePredictMarkets() {
  const [markets, setMarkets]   = useState<LiveMarket[]>([])
  const [loading, setLoading]   = useState(true)
  const [error, setError]       = useState<string | null>(null)
  const [lastUpdated, setLastUpdated] = useState<number | null>(null)

  const load = useCallback(async () => {
    try {
      setError(null)
      const data = await fetchLiveMarkets()
      setMarkets(data)
      setLastUpdated(Date.now())
    } catch (e) {
      setError(e instanceof Error ? e.message : "โหลดข้อมูลไม่สำเร็จ")
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    load()
    const id = setInterval(load, POLL_INTERVAL)
    return () => clearInterval(id)
  }, [load])

  return { markets, loading, error, lastUpdated, refetch: load }
}