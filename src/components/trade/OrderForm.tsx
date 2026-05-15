"use client";

import { useState, useEffect } from "react";
import clsx from "clsx";
import { useWalletStore } from "@/store/walletStore";
import { useTradingStore } from "@/store/tradingStore";
import { usePlaceOrder } from "@/hooks/usePlaceOrder";
import { isTradingEnabled, updateLeverage } from "@/lib/hl/exchange";
import SetupTradingButton from "./SetupTradingButton";

const PCT_OPTIONS = [25, 50, 75, 100];
const ORDER_TYPES = ["Market", "Limit"] as const;
type OrderType = (typeof ORDER_TYPES)[number];

interface Props {
  asset: string;
  price: string | null;
}

export default function OrderForm({ asset, price }: Props) {
  const { isConnected, address } = useWalletStore();
  const { submitOrder, status, errorMsg } = usePlaceOrder();

  // ดึงจาก store แทน fetch เอง
  const availableBuy  = useTradingStore((s) => s.availableBuy);
  const availableSell = useTradingStore((s) => s.availableSell);
  const storeLeverage    = useTradingStore((s) => s.leverage);
  const storeMaxLeverage = useTradingStore((s) => s.maxLeverage);

  const [tradingEnabled, setTradingEnabled] = useState(false);
  const [side, setSide] = useState<"buy" | "sell">("buy");
  const [orderType, setOrderType] = useState<OrderType>("Market");
  const [amount, setAmount] = useState("");
  const [limitPrice, setLimitPrice] = useState("");
  const [leverage, setLeverage] = useState(storeLeverage);
  const [showLeverage, setShowLeverage] = useState(false);
  const [savingLeverage, setSavingLeverage] = useState(false);

  const available = side === "buy" ? availableBuy : availableSell;

  // sync leverage จาก store เมื่อ store อัพเดท (เช่น เปลี่ยน asset)
  useEffect(() => {
    setLeverage(storeLeverage);
  }, [storeLeverage]);

  useEffect(() => {
    if (address) setTradingEnabled(isTradingEnabled(address));
  }, [address]);

  // เคลียร์ amount เมื่อ order สำเร็จ
  useEffect(() => {
    if (status === "success") {
      setAmount("");
      setLimitPrice("");
    }
  }, [status]);

  const numPrice = price ? Number(price) : 0;
  const numAmount = Number(amount) || 0;
  const positionSizeUsdc = numAmount * leverage;
  const isLoading = status === "signing" || status === "submitting";

  const buttonLabel = () => {
    if (!isConnected) return "เชื่อมต่อกระเป๋าก่อน";
    if (status === "signing") return "รอ Sign ใน MetaMask…";
    if (status === "submitting") return "กำลังส่งออเดอร์…";
    if (status === "success") return "✓ ส่งออเดอร์สำเร็จ";
    if (status === "error") return "ลองใหม่อีกครั้ง";
    return "Place Order";
  };

  const handlePct = (pct: number) => {
    if (available <= 0) return;
    setAmount(((available * pct) / 100).toFixed(2));
  };

  const [validationError, setValidationError] = useState("");

  const handleSubmit = async () => {
    if (!isConnected || !amount || numAmount <= 0 || isLoading) return;
    const px = orderType === "Limit" ? Number(limitPrice) : numPrice;
    if (orderType === "Limit" && !limitPrice) return;

    const positionValue = numAmount * leverage;
    if (positionValue < 10) {
      setValidationError("ขนาด Position ต้องมากกว่า $10");
      return;
    }
    setValidationError("");

    const sizeInAsset = numPrice > 0 ? (numAmount * leverage) / numPrice : 0;
    await submitOrder(asset, side === "buy", sizeInAsset, px, orderType === "Market");
  };

  const handleSaveLeverage = async (newLeverage: number) => {
    if (!address) return;
    setSavingLeverage(true);
    try {
      await updateLeverage(asset, newLeverage, false, address);
      setLeverage(newLeverage);
      setShowLeverage(false);
    } catch (e) {
      console.error("updateLeverage failed", e);
    } finally {
      setSavingLeverage(false);
    }
  };

  if (isConnected && !tradingEnabled) {
    return <SetupTradingButton onDone={() => setTradingEnabled(true)} />;
  }

  return (
    <div className="flex flex-col h-full p-3 gap-3 overflow-y-auto bg-bg-primary">
      {/* Long / Short */}
      <div className="grid grid-cols-2 border border-border rounded-lg overflow-hidden text-sm font-semibold">
        <button
          onClick={() => setSide("buy")}
          className={clsx("py-2 transition-colors", side === "buy" ? "bg-up text-white" : "text-text-muted hover:text-text-primary")}
        >Long</button>
        <button
          onClick={() => setSide("sell")}
          className={clsx("py-2 transition-colors", side === "sell" ? "bg-down text-white" : "text-text-muted hover:text-text-primary")}
        >Short</button>
      </div>

      {/* Order type */}
      <div className="flex gap-1.5">
        {ORDER_TYPES.map((t) => (
          <button
            key={t}
            onClick={() => setOrderType(t)}
            className={clsx(
              "flex-1 py-1.5 text-xs font-semibold rounded-lg border transition-colors",
              orderType === t ? "border-text-primary text-text-primary bg-bg-tertiary" : "border-border text-text-muted hover:text-text-primary"
            )}
          >
            {t === "Market" ? "ทันที (Market)" : "ตั้งราคา (Limit)"}
          </button>
        ))}
      </div>

      {/* Limit price */}
      {orderType === "Limit" && (
        <div>
          <label className="text-[11px] text-text-muted mb-1 block">ราคา Limit</label>
          <div className="flex items-center bg-bg-secondary border border-border rounded-lg px-3 py-2">
            <input
              type="number" value={limitPrice}
              onChange={(e) => setLimitPrice(e.target.value)}
              placeholder={price ?? "0.00"}
              className="w-[90%] bg-transparent text-sm font-mono text-text-primary outline-none placeholder:text-text-faint"
            />
            <span className="text-xs text-text-muted">USDC</span>
          </div>
        </div>
      )}

      {/* Margin input */}
      <div>
        <div className="flex justify-between mb-1">
          <label className="text-[11px] text-text-muted">Margin (USDC)</label>
          <span className="text-[11px] text-text-muted">
            พร้อมใช้:{" "}
            <span className="font-mono font-semibold text-text-primary">${available.toFixed(2)}</span>
          </span>
        </div>
        <div className="flex items-center bg-bg-secondary border border-border rounded-lg px-3 py-2">
          <input
            type="number" value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.00"
            className="w-[90%] bg-transparent text-sm font-mono text-text-primary outline-none placeholder:text-text-faint"
          />
          <span className="text-xs text-text-muted">USDC</span>
        </div>
      </div>
      {validationError && (
        <div className="text-[11px] text-down px-1">{validationError}</div>
      )}

      {/* % shortcuts */}
      <div className="grid grid-cols-4 gap-1.5">
        {PCT_OPTIONS.map((pct) => (
          <button
            key={pct} onClick={() => handlePct(pct)}
            className="py-1.5 text-xs text-text-muted border border-border rounded-lg hover:border-text-secondary hover:text-text-primary transition-colors"
          >{pct}%</button>
        ))}
      </div>

      {/* Leverage */}
      <div className="border border-border rounded-lg overflow-hidden">
        <button
          onClick={() => setShowLeverage(!showLeverage)}
          className="w-full flex items-center justify-between px-3 py-2 text-[11px] hover:bg-bg-secondary transition-colors"
        >
          <span className="text-text-muted">Leverage</span>
          <div className="flex items-center gap-1.5">
            <span className="font-mono font-semibold text-text-primary">{leverage}×</span>
            <span className="text-text-faint">/ {storeMaxLeverage}×</span>
            <span className="text-text-faint ml-1">{showLeverage ? "▲" : "▼"}</span>
          </div>
        </button>
        {showLeverage && (
          <div className="px-3 pb-3 pt-2 border-t border-border flex flex-col gap-2 bg-bg-secondary">
            <input
              type="range" min={1} max={storeMaxLeverage} value={leverage}
              onChange={(e) => setLeverage(Number(e.target.value))}
              className="w-full accent-brand"
            />
            <div className="flex justify-between text-[10px] text-text-faint">
              <span>1×</span>
              <span>{Math.round(storeMaxLeverage / 2)}×</span>
              <span>{storeMaxLeverage}×</span>
            </div>
            <button
              onClick={() => handleSaveLeverage(leverage)}
              disabled={savingLeverage}
              className="w-full py-1.5 text-[11px] font-semibold rounded-lg bg-brand text-white disabled:opacity-40 transition-colors"
            >
              {savingLeverage ? "กำลังบันทึก..." : `บันทึก ${leverage}×`}
            </button>
          </div>
        )}
      </div>

      {/* Position size */}
      {numAmount > 0 && (
        <div className="flex justify-between text-[11px] px-3 py-2 bg-bg-secondary rounded-lg border border-border">
          <span className="text-text-muted">ขนาด Position</span>
          <span className="font-mono font-semibold text-text-primary">${positionSizeUsdc.toFixed(2)} USDC</span>
        </div>
      )}

      {/* Error */}
      {errorMsg && status === "error" && (
        <div className="text-[11px] text-down bg-red-50 border border-red-100 rounded-lg px-3 py-2">{errorMsg}</div>
      )}

      {/* Submit */}
      <button
        onClick={handleSubmit}
        disabled={!isConnected || !amount || isLoading}
        className={clsx(
          "w-full py-2.5 rounded-xl text-sm font-bold transition-all mt-auto",
          isLoading && "bg-text-muted text-white cursor-wait",
          !isLoading && status === "success" && "bg-up/80 text-white",
          !isLoading && status === "error" && "bg-down text-white",
          !isLoading && status === "idle" && side === "buy" && "bg-up text-white",
          !isLoading && status === "idle" && side === "sell" && "bg-down text-white",
          (!isConnected || !amount) && "opacity-40 cursor-not-allowed",
        )}
      >{buttonLabel()}</button>
    </div>
  );
}