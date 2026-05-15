"use client"

import { useState, useEffect, useRef } from "react"
import { useWalletStore } from "@/store/walletStore"

const HL_WS = process.env.NEXT_PUBLIC_HL_WS_URL!

export interface LedgerEntry {
  time: number
  hash: string
  type: string
  usdc?: string
  fee?: string
  vault?: string
  nonce?: number
  netWithdrawnUsd?: string
  requestedUsd?: string
}

function parseDelta(delta: any): LedgerEntry["type"] | null {
  return delta?.type ?? null
}

export function useLedgerUpdates() {
  const { address } = useWalletStore()
  const [entries, setEntries] = useState<LedgerEntry[]>([])
  const wsRef = useRef<WebSocket | null>(null)

  useEffect(() => {
    if (!address) return

    let active = true

    function connect() {
      const ws = new WebSocket(HL_WS)
      wsRef.current = ws

      ws.onopen = () => {
        ws.send(JSON.stringify({
          method: "subscribe",
          subscription: {
            type: "userNonFundingLedgerUpdates",
            user: address,
          },
        }))
      }

      ws.onmessage = (e) => {
        if (!active) return
        try {
          const msg = JSON.parse(e.data)
          if (msg.channel !== "userNonFundingLedgerUpdates") return

          const data = msg.data
          const updates = data?.nonFundingLedgerUpdates ?? []

          const parsed: LedgerEntry[] = updates.map((u: any) => ({
            time:           u.time,
            hash:           u.hash,
            type:           u.delta?.type ?? "unknown",
            usdc:           u.delta?.usdc ?? u.delta?.netWithdrawnUsd ?? u.delta?.requestedUsd,
            fee:            u.delta?.fee,
            vault:          u.delta?.vault,
            nonce:          u.delta?.nonce,
            netWithdrawnUsd: u.delta?.netWithdrawnUsd,
            requestedUsd:   u.delta?.requestedUsd,
          }))

          // snapshot = replace, update = prepend
          if (data.isSnapshot) {
            setEntries(parsed.reverse()) // ล่าสุดก่อน
          } else {
            setEntries((prev) => [...parsed, ...prev])
          }
        } catch {}
      }

      ws.onclose = () => { if (active) setTimeout(connect, 3000) }
      ws.onerror = () => ws.close()
    }

    connect()
    return () => {
      active = false
      wsRef.current?.close()
    }
  }, [address])

  return entries
}