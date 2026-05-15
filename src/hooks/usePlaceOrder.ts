"use client";

import { useState } from "react";
import { placeOrder, getAssetInfo, type PlaceOrderParams } from "@/lib/hl/exchange";
import { useWalletStore } from "@/store/walletStore";


export type OrderStatus =
  | "idle"
  | "signing"
  | "submitting"
  | "success"
  | "error";

export function usePlaceOrder() {
  const { address, isConnected } = useWalletStore();
  const [status, setStatus] = useState<OrderStatus>("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [txResult, setTxResult] = useState<unknown>(null);

  const submitOrder = async (
    coin: string,
    isBuy: boolean,
    sz: number,
    limitPx: number,
    isMarket: boolean
  ) => {
    if (!isConnected || !address) {
      setErrorMsg("กรุณาเชื่อมต่อกระเป๋าก่อน");
      return;
    }

    try {
      setStatus("signing");
      setErrorMsg(null);

      const { index: assetIndex, szDecimals, maxDecimals } = await getAssetInfo(coin);

      const params: PlaceOrderParams = {
        asset: assetIndex,
        szDecimals,
        maxDecimals,
        isBuy,
        sz,
        limitPx,
        isMarket,
        reduceOnly: false,
      };

      setStatus("submitting");
      const result = await placeOrder(params, address);
      setTxResult(result);

      if (result.status === "ok") {
        setStatus("success");
      } else {
        setStatus("error");
        setErrorMsg("error" in result ? String(result.error) : "เกิดข้อผิดพลาด");
      }
    } catch (err) {
      setStatus("error");
      setErrorMsg(
        err instanceof Error ? err.message : "เกิดข้อผิดพลาดที่ไม่ทราบสาเหตุ"
      );
    } finally {
      setTimeout(() => setStatus("idle"), 3000);
    }
  };

  return { submitOrder, status, errorMsg, txResult };
}