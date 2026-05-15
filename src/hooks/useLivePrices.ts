"use client";
import { useTradingStore } from "@/store/tradingStore";

export function useLivePrices() {
  return useTradingStore((s) => s.mids);
}