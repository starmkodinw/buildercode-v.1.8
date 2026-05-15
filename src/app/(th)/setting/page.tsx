"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { revokeAgent, isTradingEnabled } from "@/lib/hl/exchange";
import { useWalletStore } from "@/store/walletStore";

// module-level cache จาก AssetSelector (import ถ้า export ออกมา หรือ clear ผ่าน localStorage)
const STORAGE_KEY_TABS = "SiamDEX_asset_tabs";
const STORAGE_KEY_FILTER = "SiamDEX_history_filter";
const STORAGE_KEY_AGENT = (address: string) =>
  `hl_agent_${address.toLowerCase()}`;

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-white border border-border rounded-2xl overflow-hidden">
      <div className="px-5 py-3 border-b border-border bg-bg-secondary">
        <span className="text-xs font-bold text-text-muted uppercase tracking-wide">
          {title}
        </span>
      </div>
      <div className="divide-y divide-border">{children}</div>
    </div>
  );
}

function SettingRow({
  label,
  description,
  action,
  danger = false,
}: {
  label: string;
  description: string;
  action: React.ReactNode;
  danger?: boolean;
}) {
  return (
    <div className="flex items-center justify-between px-5 py-4 gap-4">
      <div className="flex flex-col gap-0.5 min-w-0">
        <span
          className={`text-sm font-semibold ${danger ? "text-down" : "text-text-primary"}`}
        >
          {label}
        </span>
        <span className="text-[11px] text-text-muted leading-relaxed">
          {description}
        </span>
      </div>
      <div className="shrink-0">{action}</div>
    </div>
  );
}

function ActionButton({
  label,
  onClick,
  danger = false,
  disabled = false,
  done = false,
}: {
  label: string;
  onClick: () => void;
  danger?: boolean;
  disabled?: boolean;
  done?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled || done}
      className={`
        px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors
        ${
          done
            ? "border-up/30 text-up bg-green-50 cursor-default"
            : danger
              ? "border-down/30 text-down hover:bg-red-50"
              : "border-border text-text-secondary hover:bg-bg-secondary"
        }
        disabled:opacity-40 disabled:cursor-not-allowed
      `}
    >
      {done ? "✓ เสร็จแล้ว" : label}
    </button>
  );
}

export default function SettingsPage() {
  const { address, isConnected } = useWalletStore();
  const [done, setDone] = useState<Record<string, boolean>>({});
  const [tradingEnabled, setTradingEnabled] = useState(false);
  const [tabCount, setTabCount] = useState(0);

  useEffect(() => {
    if (address) {
      setTradingEnabled(isTradingEnabled(address));
    }
    // นับ tabs ที่บันทึกไว้
    try {
      const saved = localStorage.getItem(STORAGE_KEY_TABS);
      if (saved) setTabCount(JSON.parse(saved).length);
    } catch {}
  }, [address]);

  const flash = (key: string) => {
    setDone((prev) => ({ ...prev, [key]: true }));
    setTimeout(() => setDone((prev) => ({ ...prev, [key]: false })), 2000);
  };

  const handleClearAll = () => {
    // clear asset selector cache
    localStorage.removeItem(STORAGE_KEY_TABS);
    // clear agent
    if (address) revokeAgent(address);
    // clear localStorage ทั้งหมดที่ขึ้นต้น hl_
    Object.keys(localStorage)
      .filter((k) => k.startsWith("hl_"))
      .forEach((k) => localStorage.removeItem(k));
    setTradingEnabled(false);
    setTabCount(0);
    flash("all");
    // clear history mode
    localStorage.removeItem(STORAGE_KEY_FILTER);
  };

  const handleClearAssetSelector = () => {
    localStorage.removeItem(STORAGE_KEY_TABS);
    setTabCount(0);
    flash("tabs");
  };

  const handleClearSetupTrading = () => {
    if (!address) return;
    revokeAgent(address);
    setTradingEnabled(false);
    flash("agent");
  };

  const handleResetTabs = () => {
    localStorage.setItem(
      STORAGE_KEY_TABS,
      JSON.stringify(["BTC", "xyz:GOLD", "xyz:CL", "xyz:TSLA", "xyz:SP500"]),
    );
    setTabCount(4);
    flash("resetTabs");
  };

  return (
    <div className="bg-bg-primary flex items-center min-h-screen">
      <div className="max-w-2xl mx-auto px-4 py-8 flex flex-col gap-5">
        {/* Cache */}
        <Section title="แคช (Cache)">
          <SettingRow
            label="รีเซ็ต Asset Selector"
            description="ล้างข้อมูล coin ที่ cache ไว้ และรีเซ็ต tabs กลับเป็นค่าเริ่มต้น"
            action={
              <ActionButton
                label="รีเซ็ต"
                onClick={handleResetTabs}
                done={done["resetTabs"]}
              />
            }
          />
          <SettingRow
            label="รีเซ็ต Filter Open Orders และ ประวัติการเทรด"
            description="กลับไปแสดงเฉพาะเหรียญที่เลือกอยู่ (Active)"
            action={
              <ActionButton
                label="รีเซ็ต"
                onClick={() => {
                  localStorage.removeItem(STORAGE_KEY_FILTER);
                  flash("filter");
                }}
                done={done["filter"]}
              />
            }
          />
        </Section>

        {/* Trading */}
        <Section title="การเทรด">
          <SettingRow
            label="สถานะ Setup Trading"
            description={
              tradingEnabled
                ? "Setup แล้ว — Agent wallet พร้อมใช้งาน"
                : "ยังไม่ได้ Setup — ต้อง Setup ก่อนเทรดได้"
            }
            action={
              <span
                className={`text-xs font-semibold px-2 py-1 rounded-full ${
                  tradingEnabled
                    ? "bg-green-50 text-up border border-green-100"
                    : "bg-red-50 text-down border border-red-100"
                }`}
              >
                {tradingEnabled ? "✓ พร้อมใช้" : "ยังไม่ได้ Setup"}
              </span>
            }
          />
          <SettingRow
            label="ยกเลิก Setup Trading"
            description="ลบ Agent wallet ออกจาก browser · ต้อง Setup ใหม่ก่อนเทรด · ไม่มีผลต่อเงินใน Hyperliquid"
            danger
            action={
              <ActionButton
                label="ยกเลิก"
                onClick={handleClearSetupTrading}
                danger
                disabled={!isConnected || !tradingEnabled}
                done={done["agent"]}
              />
            }
          />
        </Section>

        {/* Wallet */}
        <Section title="กระเป๋าเงิน">
          <SettingRow
            label="Wallet ที่เชื่อมต่อ"
            description={
              isConnected && address ? address : "ยังไม่ได้เชื่อมต่อ"
            }
            action={
              isConnected ? (
                <span className="text-xs font-mono text-text-muted bg-bg-secondary px-2 py-1 rounded-lg border border-border">
                  {address?.slice(0, 6)}…{address?.slice(-4)}
                </span>
              ) : (
                <Link
                  href="/trade"
                  className="text-xs font-semibold text-brand hover:underline"
                >
                  เชื่อมต่อ →
                </Link>
              )
            }
          />
          <SettingRow
            label="ยกเลิก Agent บน Hyperliquid"
            description="ยกเลิก Agent wallet ผ่าน Hyperliquid โดยตรง สำหรับความปลอดภัยสูงสุด"
            action={
              <a
                href="https://app.hyperliquid.xyz/API"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-lg text-xs font-semibold border border-border text-text-secondary hover:bg-bg-secondary transition-colors"
              >
                เปิด HL →
              </a>
            }
          />
        </Section>

        {/* Danger Zone */}
        <Section title="⚠️ Danger Zone">
          <SettingRow
            label="เคลียร์ทุกอย่าง"
            description="ล้าง Agent wallet, tabs, และ cache ทั้งหมดของ SiamDEX ใน browser นี้ · ต้อง Setup Trading ใหม่"
            danger
            action={
              <ActionButton
                label="เคลียร์ทั้งหมด"
                onClick={handleClearAll}
                danger
                done={done["all"]}
              />
            }
          />
        </Section>
      </div>
    </div>
  );
}
