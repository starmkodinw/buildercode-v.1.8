"use client";

import { useState } from "react";
import { setupTrading } from "@/lib/hl/exchange";
import { useWalletStore } from "@/store/walletStore";

export default function SetupTradingButton({ onDone }: { onDone: () => void }) {
  const { address } = useWalletStore();
  const [step, setStep] = useState<"idle" | "builder" | "agent" | "done">(
    "idle",
  );
  const [error, setError] = useState<string | null>(null);

  const handleSetup = async () => {
    if (!address) return;
    try {
      setError(null);
      setStep("builder");
      await setupTrading(address);
      setStep("done");
      setTimeout(onDone, 800);
    } catch (err) {
      setError(err instanceof Error ? err.message : "เกิดข้อผิดพลาด");
      setStep("idle");
    }
  };

  const stepLabel = {
    idle: "⚡ Setup Trading (ทำครั้งเดียว)",
    builder: "กำลัง Sign ApproveBuilderFee… (1/2)",
    agent: "กำลัง Sign ApproveAgent… (2/2)",
    done: "✓ Setup สำเร็จ!",
  }[step];

  return (
    <div className="flex flex-col gap-3 p-4">
      <div className="bg-blue-50 border border-blue-100 rounded-xl p-3">
        <p className="text-xs text-brand font-semibold mb-1">
          ต้อง Setup ก่อนเทรดครั้งแรก
        </p>
        <p className="text-[11px] text-text-muted leading-relaxed">
          Sign 2 ครั้งใน MetaMask เพื่อ authorize การเทรด หลังจากนี้ไม่ต้อง sign
          ทุกครั้งอีกแล้ว
        </p>
      </div>

      <button
        onClick={handleSetup}
        disabled={step !== "idle"}
        className="w-full py-2.5 rounded-xl text-sm font-bold bg-brand text-white hover:opacity-80 transition-opacity disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {stepLabel}
      </button>

      {error && (
        <div className="text-[11px] bg-red-50 border border-red-100 rounded-lg px-3 py-2">
          {error.toLowerCase().includes("deposit") ? (
            <div className="flex flex-col gap-2">
              <p className="text-down font-semibold">ต้องฝาก USDC ก่อนใช้งาน</p>
              <p className="text-text-muted leading-relaxed">
                Hyperliquid กำหนดให้ต้อง deposit ขั้นต่ำ 5 USDC ก่อนจึงจะ setup
                การเทรดได้
              </p>
              <button
                onClick={() =>
                  window.dispatchEvent(new CustomEvent("hl:open:deposit"))
                }
                className="w-full py-1.5 rounded-lg text-xs font-semibold bg-brand text-white"
              >
                ฝาก USDC ตอนนี้
              </button>
            </div>
          ) : (
            <p className="text-down">{error}</p>
          )}
        </div>
      )}

      <p className="text-[11px] text-text-muted text-center">
        Agent key เก็บใน browser ของคุณเท่านั้น ·{" "}
        <a
          href="https://app.hyperliquid.xyz/API"
          target="_blank"
          rel="noopener noreferrer"
          className="text-brand underline"
        >
          ยกเลิกได้ที่ HL
        </a>
      </p>
    </div>
  );
}
