"use client";

import { useState, useEffect } from "react";
import clsx from "clsx";
import { useWalletStore } from "@/store/walletStore";
import {
  depositUSDC,
  withdrawUSDC,
  getArbitrumUSDCBalance,
} from "@/lib/hl/bridge";
import { getAgentWallet } from "@/lib/hl/exchange";
import { fetchWebData2 } from "@/lib/hl/client";

type Tab = "deposit" | "withdraw";

interface Props {
  onClose: () => void;
}

export default function DepositWithdrawModal({ onClose }: Props) {
  const { address } = useWalletStore();
  const [tab, setTab] = useState<Tab>("deposit");
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  // Balances
  const [arbBalance, setArbBalance] = useState<number | null>(null);
  const [hlBalance, setHlBalance] = useState<number | null>(null);

  useEffect(() => {
    if (!address) return;
    // ดึง Arbitrum USDC balance
    getArbitrumUSDCBalance(address)
      .then(setArbBalance)
      .catch(() => setArbBalance(null));

    // ดึง HL spot USDC balance
    fetchWebData2(address)
      .then((data: any) => {
        // spot balance
        const spot = data.spotState?.balances ?? [];
        const usdc = spot.find((b: any) => b.coin === "USDC");
        const spotBalance = usdc ? Number(usdc.total) - Number(usdc.hold) : 0;

        // perps withdrawable
        const withdrawable = Number(data.clearinghouseState?.withdrawable ?? 0);

        // รวมกัน — แสดงยอดที่ถอนได้จริงๆ
        setHlBalance(spotBalance + withdrawable);
      })
      .catch(() => setHlBalance(null));
  }, [address]);

  const handleDeposit = async () => {
    if (!amount || Number(amount) < 5) {
      setMessage("ฝากขั้นต่ำ 5 USDC");
      setStatus("error");
      return;
    }
    try {
      setLoading(true);
      setStatus("idle");
      const txHash = await depositUSDC(Number(amount));
      setStatus("success");
      setMessage(`ฝากสำเร็จ! TX: ${txHash.slice(0, 10)}... รอ ~1 นาที`);
      setAmount("");
    } catch (err) {
      setStatus("error");
      setMessage(err instanceof Error ? err.message : "เกิดข้อผิดพลาด");
    } finally {
      setLoading(false);
    }
  };

  const handleWithdraw = async () => {
    if (!address || !amount || Number(amount) <= 0) return;
    if (hlBalance !== null && Number(amount) > hlBalance) {
      setStatus("error");
      setMessage(`ยอดถอนสูงสุด $${(hlBalance)}`);
      return;
    }
    try {
      setLoading(true);
      setStatus("idle");
      await withdrawUSDC(Number(amount), address); // ← ไม่ต้องส่ง agentWallet แล้ว
      setStatus("success");
      setMessage(`ถอนสำเร็จ! รอ ~3-4 นาที USDC จะเข้า MetaMask`);
      setAmount("");
    } catch (err) {
      setStatus("error");
      setMessage(err instanceof Error ? err.message : "เกิดข้อผิดพลาด");
    } finally {
      setLoading(false);
    }
  };

  return (
    // Backdrop
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40"
      onClick={onClose}
    >
      <div
        className="bg-bg-primary border border-border rounded-2xl w-[360px] shadow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <span className="font-semibold text-text-primary">
            ฝาก / ถอน USDC
          </span>
          <button
            onClick={onClose}
            className="text-text-muted hover:text-text-primary text-lg leading-none"
          >
            ✕
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-border">
          {(["deposit", "withdraw"] as Tab[]).map((t) => (
            <button
              key={t}
              onClick={() => {
                setTab(t);
                setStatus("idle");
                setMessage("");
              }}
              className={clsx(
                "flex-1 py-2.5 text-sm font-semibold transition-colors",
                tab === t
                  ? "text-text-primary border-b-2 border-brand"
                  : "text-text-muted hover:text-text-primary",
              )}
            >
              {t === "deposit" ? "ฝากเงิน" : "ถอนเงิน"}
            </button>
          ))}
        </div>

        <div className="p-5 flex flex-col gap-4">
          {/* Balance info */}
          <div className="grid grid-cols-2 gap-2">
            <div className="bg-bg-secondary rounded-xl p-3">
              <div className="text-[11px] text-text-muted mb-1">
                {tab === "deposit" ? "MetaMask (Arbitrum)" : "HL Perps Account"}
              </div>
              <div className="text-sm font-mono font-semibold text-text-primary">
                {tab === "deposit"
                  ? arbBalance !== null
                    ? `$${arbBalance.toFixed(2)}`
                    : "—"
                  : hlBalance !== null
                    ? `$${hlBalance}`
                    : "—"}
              </div>
            </div>
            <div className="bg-bg-secondary rounded-xl p-3">
              <div className="text-[11px] text-text-muted mb-1">
                {tab === "deposit" ? "HL Perps Account" : "MetaMask (Arbitrum)"}
              </div>
              <div className="text-sm font-mono font-semibold text-text-primary">
                {tab === "deposit"
                  ? hlBalance !== null
                    ? `$${hlBalance}`
                    : "—"
                  : arbBalance !== null
                    ? `$${arbBalance.toFixed(2)}`
                    : "—"}
              </div>
            </div>
          </div>

          {/* Amount input */}
          <div>
            <div className="flex justify-between mb-1">
              <label className="text-[11px] text-text-muted">จำนวน USDC</label>
              {tab === "deposit" && (
                <button
                  onClick={() => arbBalance && setAmount(arbBalance.toFixed(2))}
                  className="text-[11px] text-brand hover:underline"
                >
                  MAX
                </button>
              )}
              {tab === "withdraw" && (
                <button
                  onClick={() =>
                    hlBalance &&
                    setAmount(
                      (hlBalance).toFixed(6),
                    )
                  }
                  className="text-[11px] text-brand hover:underline"
                >
                  MAX
                </button>
              )}
            </div>
            <div className="flex items-center bg-bg-secondary border border-border rounded-xl px-3 py-2.5">
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                className="flex-1 bg-transparent text-sm font-mono text-text-primary outline-none placeholder:text-text-faint"
              />
              <span className="text-xs text-text-muted">USDC</span>
            </div>
            {tab === "deposit" && (
              <p className="text-[11px] text-text-faint mt-1">
                ฝากขั้นต่ำ 5 USDC
              </p>
            )}
            {tab === "withdraw" && (
              <p className="text-[11px] text-text-faint mt-1">
                ค่าธรรมเนียม 1 USDC · ใช้เวลา ~3-4 นาที
              </p>
            )}
          </div>

          {/* Status message */}
          {message && (
            <div
              className={clsx(
                "text-[11px] rounded-xl px-3 py-2",
                status === "success"
                  ? "bg-green-50 text-up border border-green-100"
                  : "bg-red-50 text-down border border-red-100",
              )}
            >
              {message}
            </div>
          )}

          {/* Submit button */}
          <button
            onClick={tab === "deposit" ? handleDeposit : handleWithdraw}
            disabled={loading || !amount}
            className={clsx(
              "w-full py-3 rounded-xl text-sm font-bold transition-all",
              tab === "deposit"
                ? "bg-brand text-white"
                : "bg-text-primary text-white",
              (loading || !amount) && "opacity-40 cursor-not-allowed",
            )}
          >
            {loading
              ? tab === "deposit"
                ? "กำลังฝาก..."
                : "กำลังถอน..."
              : tab === "deposit"
                ? "ฝาก USDC"
                : "ถอน USDC"}
          </button>
        </div>
      </div>
    </div>
  );
}
