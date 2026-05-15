"use client";

import { useState } from "react";
import { useWalletStore } from "@/store/walletStore";
import { useTradingStore } from "@/store/tradingStore";
import { placeOrder, getAssetInfo } from "@/lib/hl/exchange";
import type { AssetPosition } from "@/types/hyperliquid";
import { toast } from "sonner";

interface Props {
  onSelect: (key: string) => void;
}

export default function OpenOrders({ onSelect }: Props) {
  const { address, isConnected } = useWalletStore();
  const positions = useTradingStore((s) => s.positions) as AssetPosition[];
  const [closingCoin, setClosingCoin] = useState<string | null>(null);
  const mids = useTradingStore((s) => s.mids);

  const handleClose = async (p: AssetPosition) => {
    if (!address || closingCoin) return;
    const pos = p.position;
    const isLong = Number(pos.szi) > 0;
    const size = Math.abs(Number(pos.szi));

    setClosingCoin(pos.coin);
    try {
      // getAssetInfo ครั้งเดียว — maxDecimals คำนวณจาก markPx จริง
      const { index, szDecimals, maxDecimals } = await getAssetInfo(pos.coin);

      // ใช้ราคาปัจจุบันจาก mids (real-time) ถ้ามี
      const currentPx = mids[pos.coin]
        ? Number(mids[pos.coin])
        : Number(pos.positionValue) / size;

      const result = await placeOrder(
        {
          asset: index,
          szDecimals,
          maxDecimals,
          isBuy: !isLong,
          sz: size,
          limitPx: currentPx, // placeOrder จะคูณ slippage 0.97/1.03 เอง
          isMarket: true,
          reduceOnly: true,
        },
        address,
      );

      if (result.status === "ok") {
        window.dispatchEvent(new CustomEvent("hl:position:closed"));
      } else {
        const errMsg = result.error;
        if (errMsg?.includes("429") || errMsg === "null" || !errMsg) {
          toast.error("เซิร์ฟเวอร์ยุ่ง กรุณาลองใหม่อีกครั้ง");
        } else {
          toast.error(`ปิด position ไม่สำเร็จ: ${errMsg}`);
        }
      }
    } catch (e) {
      toast.error(
        `เกิดข้อผิดพลาด: ${e instanceof Error ? e.message : "กรุณาลองใหม่"}`,
      );
    } finally {
      setClosingCoin(null);
    }
  };

  if (!isConnected) return null;

  return (
    <div className="bg-bg-primary">
      {positions.length === 0 ? (
        <div className="px-4 py-3 text-[11px] text-text-muted"></div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-[11px]">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left px-4 py-2 text-text-muted font-medium">
                  สินทรัพย์
                </th>
                <th className="text-right px-4 py-2 text-text-muted font-medium">
                  Margin ที่ใช้
                </th>
                <th className="text-right px-4 py-2 text-text-muted font-medium">
                  มูลค่า
                </th>
                <th className="text-right px-4 py-2 text-text-muted font-medium">
                  ราคาเข้า
                </th>
                <th className="text-right px-4 py-2 text-text-muted font-medium">
                  ราคาปัจจุบัน
                </th>
                <th className="text-right px-4 py-2 text-text-muted font-medium">
                  PnL
                </th>
                <th className="text-right px-4 py-2 text-text-muted font-medium">
                  ราคา Liq.
                </th>
                <th className="text-right px-4 py-2 text-text-muted font-medium">
                  ปิด
                </th>
              </tr>
            </thead>
            <tbody>
              {positions.map((p) => {
                const pos = p.position;
                const isLong = Number(pos.szi) > 0;
                const pnl = Number(pos.unrealizedPnl);
                const pnlPct = Number(pos.returnOnEquity) * 100;
                const isClosing = closingCoin === pos.coin;
                return (
                  <tr
                    key={pos.coin}
                    className="border-b border-border last:border-0 hover:bg-bg-secondary transition-colors"
                  >
                    <td className="px-4 py-2 font-semibold text-text-primary">
                      <span
                        onClick={() => onSelect(pos.coin)}
                        className="cursor-pointer"
                      >
                        {pos.coin}
                      </span>{" "}
                      <span
                        className={
                          isLong
                            ? "text-up ml-2 font-medium"
                            : "text-down ml-2 font-medium"
                        }
                      >
                        {isLong ? "Long" : "Short"} {pos.leverage.value}×
                      </span>
                    </td>
                    <td className="px-4 py-2 text-right font-mono text-text-secondary">
                      ${Number(pos.marginUsed).toFixed(2)}
                    </td>
                    <td className="px-4 py-2 text-right font-mono text-text-secondary">
                      <div className="flex flex-col mt-2">
                        <div>${Number(pos.positionValue).toLocaleString()}</div>
                        <div className="text-[8px] text-gray-500">
                          ({Math.abs(Number(pos.szi))} {pos.coin})
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-2 text-right font-mono text-text-secondary">
                      ${Number(pos.entryPx).toLocaleString()}
                    </td>
                    <td className="px-4 py-2 text-right font-mono text-text-primary">
                      {(() => {
                        const px = mids[pos.coin]
                          ? Number(mids[pos.coin])
                          : Number(pos.positionValue) /
                            Math.abs(Number(pos.szi));
                        return px > 0 ? `$${px.toLocaleString()}` : "—";
                      })()}
                    </td>
                    <td className="px-4 py-2 text-right font-mono">
                      <span className={pnl >= 0 ? "text-up" : "text-down"}>
                        {pnl >= 0 ? "+" : ""}${pnl.toFixed(2)}
                      </span>
                      <span
                        className={`ml-1 text-[10px] ${pnl >= 0 ? "text-up" : "text-down"}`}
                      >
                        ({pnlPct >= 0 ? "+" : ""}
                        {pnlPct.toFixed(1)}%)
                      </span>
                    </td>
                    <td className="px-4 py-2 text-right font-mono text-text-muted">
                      {pos.liquidationPx
                        ? `$${Number(pos.liquidationPx).toLocaleString()}`
                        : "—"}
                    </td>
                    <td className="px-4 py-2 text-right">
                      <button
                        onClick={() => handleClose(p)}
                        disabled={!!closingCoin}
                        className="px-2.5 py-1 text-[10px] font-semibold rounded-md border transition-colors border-down/50 text-down hover:bg-down hover:text-white disabled:opacity-40 disabled:cursor-not-allowed"
                      >
                        {isClosing ? "กำลังปิด..." : "ปิด"}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
