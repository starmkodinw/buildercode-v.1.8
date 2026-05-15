"use client";

import { useState, useRef, useEffect } from "react";
import { useWalletStore } from "@/store/walletStore";
import { useTradingStore } from "@/store/tradingStore";
import { getAgentWallet, getAssetInfo } from "@/lib/hl/exchange";
import { createL1ActionHash } from "@nktkas/hyperliquid/signing";
import { ethers } from "ethers";

const BASE_URL = process.env.NEXT_PUBLIC_HL_API_URL!;
const STORAGE_KEY_FILTER = "SiamDEX_history_filter";
type FilterMode = "active" | "all";

async function cancelOrder(oid: number, coin: string, userAddress: string): Promise<void> {
  const agentWallet = getAgentWallet(userAddress);
  if (!agentWallet) throw new Error("No agent wallet");

  const { index } = await getAssetInfo(coin);
  const nonce = Date.now();
  const action = { type: "cancel", cancels: [{ a: index, o: oid }] };
  const actionHash = createL1ActionHash({ action, nonce });

  const domain = {
    name: "Exchange", version: "1", chainId: 1337,
    verifyingContract: "0x0000000000000000000000000000000000000000" as `0x${string}`,
  };
  const types = {
    Agent: [{ name: "source", type: "string" }, { name: "connectionId", type: "bytes32" }],
  };

  const signature = ethers.Signature.from(
    await agentWallet.signTypedData(domain, types, { source: "a", connectionId: actionHash })
  );

  const res = await fetch(`${BASE_URL}/exchange`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      action, nonce,
      signature: { r: signature.r, s: signature.s, v: signature.v },
    }),
  });
  const data = await res.json();
  if (data.status !== "ok") throw new Error(JSON.stringify(data));
}

// HL side logic:
// "A" (Ask) = Sell → ถ้า reduceOnly = Close Long, ถ้าไม่ = Open Short
// "B" (Bid) = Buy  → ถ้า reduceOnly = Close Short, ถ้าไม่ = Open Long
function getSideLabel(side: string, reduceOnly: boolean, isPositionTpsl: boolean): string {
  if (isPositionTpsl) {
    return side === "A" ? "Close Long" : "Close Short";
  }
  if (side === "A") return reduceOnly ? "Close Long" : "Open Short";
  return reduceOnly ? "Close Short" : "Open Long";
}

function getSideColor(label: string): string {
  if (label.startsWith("Open Long")) return "text-up";
  if (label.startsWith("Open Short")) return "text-down";
  if (label.startsWith("Close Long")) return "text-down";
  if (label.startsWith("Close Short")) return "text-up";
  return "text-text-secondary";
}

interface Props {
  asset: string;
}

export default function OpenOrdersList({ asset }: Props) {
  const { address, isConnected } = useWalletStore();
  const allOrders = useTradingStore((s) => s.openOrders.sort((a, b) => b.timestamp - a.timestamp)); // sort by time desc
  const [cancellingOid, setCancellingOid] = useState<number | null>(null);
  const [filterMode, setFilterMode] = useState<FilterMode>(
    () => typeof window !== "undefined"
      ? (localStorage.getItem(STORAGE_KEY_FILTER) as FilterMode) ?? "active"
      : "active"
  );
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const orders = filterMode === "active"
    ? allOrders.filter((o) => o.coin === asset)
    : allOrders;

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    if (dropdownOpen) document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [dropdownOpen]);

  const handleSetFilter = (mode: FilterMode) => {
    setFilterMode(mode);
    localStorage.setItem(STORAGE_KEY_FILTER, mode);
    setDropdownOpen(false);
  };

  const handleCancel = async (order: typeof orders[0]) => {
    if (!address || cancellingOid) return;
    setCancellingOid(order.oid);
    try {
      await cancelOrder(order.oid, order.coin, address);
    } catch (e) {
      alert(`ยกเลิกไม่สำเร็จ: ${e instanceof Error ? e.message : e}`);
    } finally {
      setCancellingOid(null);
    }
  };

  if (!isConnected) return null;

  return (
    <div className="bg-bg-primary h-full">
      {orders.length === 0 ? (
        <div className="px-4 py-3 text-[11px] text-text-muted"></div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-[11px]">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left px-4 py-2 text-text-muted font-medium">เวลา</th>
                <th className="text-left px-4 py-2 text-text-muted font-medium">เหรียญ</th>
                <th className="text-left px-4 py-2 text-text-muted font-medium">ประเภท</th>
                <th className="text-left px-4 py-2 text-text-muted font-medium">ด้าน</th>
                <th className="text-right px-4 py-2 text-text-muted font-medium">ราคา</th>
                <th className="text-right px-4 py-2 text-text-muted font-medium">ขนาด</th>
                <th className="text-right px-4 py-2 text-text-muted font-medium">ยกเลิก</th>
                {/* dropdown filter */}
                <th className="text-right px-4 py-2 text-text-muted font-medium">
                  <div className="relative flex justify-end" ref={dropdownRef}>
                    <button
                      onClick={() => setDropdownOpen(o => !o)}
                      className="flex items-center gap-1 px-2 py-0.5 rounded-lg border border-border text-text-muted hover:text-text-primary hover:bg-bg-secondary transition-colors text-[10px] font-semibold"
                    >
                      {filterMode === "active" ? asset : "ALL"}
                      <svg className={`w-3 h-3 transition-transform ${dropdownOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                    {dropdownOpen && (
                      <div className="absolute top-full right-0 mt-1 w-32 bg-white border border-border rounded-xl shadow-lg overflow-hidden z-50">
                        <button
                          onClick={() => handleSetFilter("active")}
                          className={`w-full text-left px-3 py-2 text-[11px] hover:bg-bg-secondary transition-colors ${filterMode === "active" ? "font-bold text-text-primary" : "text-text-secondary"}`}
                        >
                          <div className="flex items-center justify-between">
                            <span>{asset}</span>
                            {filterMode === "active" && <span className="text-brand">✓</span>}
                          </div>
                          <div className="text-[10px] text-text-faint">เฉพาะเหรียญนี้</div>
                        </button>
                        <div className="border-t border-border" />
                        <button
                          onClick={() => handleSetFilter("all")}
                          className={`w-full text-left px-3 py-2 text-[11px] hover:bg-bg-secondary transition-colors ${filterMode === "all" ? "font-bold text-text-primary" : "text-text-secondary"}`}
                        >
                          <div className="flex items-center justify-between">
                            <span>ALL</span>
                            {filterMode === "all" && <span className="text-brand">✓</span>}
                          </div>
                          <div className="text-[10px] text-text-faint">ทุกเหรียญ</div>
                        </button>
                      </div>
                    )}
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => {
                const isCancelling = cancellingOid === o.oid;
                const isPositionTpsl = (o as any).isPositionTpsl as boolean ?? false;
                const orderType = (o as any).orderType as string ?? "";
                const triggerPx = (o as any).triggerPx as string;
                const triggerCondition = (o as any).triggerCondition as string;
                const reduceOnly = (o as any).reduceOnly as boolean ?? false;

                const isTp = orderType.startsWith("Take Profit");

                const sideLabel = getSideLabel(o.side, reduceOnly, isPositionTpsl);
                const sideColor = getSideColor(sideLabel);

                const displayPx = isPositionTpsl && triggerPx && Number(triggerPx) > 0
                  ? Number(triggerPx)
                  : Number(o.limitPx);

                const displaySz = Number(o.sz) || Number((o as any).origSz) || "—";

                const timeStr = new Date(o.timestamp).toLocaleString("th-TH", {
                  month: "short", day: "numeric",
                  hour: "2-digit", minute: "2-digit",
                });

                return (
                  <tr
                    key={o.oid}
                    className="border-b border-border last:border-0 hover:bg-bg-secondary transition-colors"
                  >
                    {/* เวลา */}
                    <td className="px-4 py-2 font-mono text-text-muted">{timeStr}</td>

                    {/* เหรียญ */}
                    <td className="px-4 py-2 font-semibold text-text-primary">{o.coin}</td>

                  

                    {/* ประเภท */}
                    <td className="px-4 py-2">
                      {isPositionTpsl ? (
                        <div className="flex flex-col gap-0.5">
                          <span className={`inline-flex w-fit text-[10px] font-bold px-1.5 py-0.5 rounded-full border ${
                            isTp
                              ? "text-up bg-green-50 border-green-200"
                              : "text-down bg-red-50 border-red-200"
                          }`}>
                            {isTp ? "TP" : "SL"}
                          </span>
                          {/* {triggerCondition && triggerCondition !== "N/A" && (
                            <span className="text-[10px] text-text-faint">{triggerCondition}</span>
                          )} */}
                        </div>
                      ) : (
                        <span className="text-text-secondary">
                          Limit
                        </span>
                      )}
                    </td>

                      {/* ด้าน */}
                    <td className="px-4 py-2">
                      <span className={`font-semibold ${sideColor}`}>{sideLabel}</span>
                    </td>

                    {/* ราคา */}
                    <td className="px-4 py-2 text-right font-mono text-text-primary">
                      ${displayPx}
                    </td>

                    {/* ขนาด */}
                    <td className="px-4 py-2 text-right font-mono text-text-secondary">
                      {displaySz}
                    </td>

                    {/* ยกเลิก */}
                    <td className="px-4 py-2 text-right">
                      <button
                        onClick={() => handleCancel(o)}
                        disabled={!!cancellingOid}
                        className="px-2.5 py-1 text-[10px] font-semibold rounded-md border transition-colors border-border text-text-muted hover:border-down hover:text-down disabled:opacity-40 disabled:cursor-not-allowed"
                      >
                        {isCancelling ? "กำลังยกเลิก..." : "ยกเลิก"}
                      </button>
                    </td>

                    {/* dropdown column — ว่าง */}
                    <td className="px-4 py-2" />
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