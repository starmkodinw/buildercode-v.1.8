"use client";

import { useState, useEffect } from "react";
import { useWalletStore } from "@/store/walletStore";
import { getAgentWallet, isTradingEnabled } from "@/lib/hl/exchange";

const BASE_URL = process.env.NEXT_PUBLIC_HL_API_URL!;
const EXCHANGE_URL = process.env.NEXT_PUBLIC_HL_API_UI_URL!;
const REF_CODE = process.env.NEXT_PUBLIC_REF_CODE ?? "";

interface ReferralState {
  referredBy: { referrer: string; code: string } | null;
  cumVlm: string;
}

async function fetchReferralState(address: string): Promise<ReferralState | null> {
  try {
    const res = await fetch(`${BASE_URL}/info`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "referral", user: address.toLowerCase() }),
    });
    return res.json();
  } catch {
    return null;
  }
}

async function setReferrer(address: string): Promise<void> {
  if (!REF_CODE) throw new Error("ไม่มี referral code");

  const { ethers } = await import("ethers");
  const { createL1ActionHash } = await import("@nktkas/hyperliquid/signing");

  // ต้องมี agent wallet จาก Setup Trading
  const agentWallet = getAgentWallet(address);
  if (!agentWallet) throw new Error("กรุณา Setup Trading ก่อน");

  const nonce = Date.now();
  const action = { type: "setReferrer", code: REF_CODE };
  const actionHash = createL1ActionHash({ action, nonce });

  // L1 action ใช้ chainId 1337 เสมอ sign ด้วย agent wallet (ไม่ใช่ MetaMask)
  const domain = {
    name: "Exchange",
    version: "1",
    chainId: 1337,
    verifyingContract: "0x0000000000000000000000000000000000000000" as `0x${string}`,
  };
  const types = {
    Agent: [
      { name: "source", type: "string" },
      { name: "connectionId", type: "bytes32" },
    ],
  };

  const sig = ethers.Signature.from(
    await agentWallet.signTypedData(domain, types, {
      source: "a",
      connectionId: actionHash,
    })
  );

  const res = await fetch(`${EXCHANGE_URL}/exchange`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      action,
      nonce,
      signature: { r: sig.r, s: sig.s, v: sig.v },
      vaultAddress: null,
    }),
  }).then(r => r.json());

  if (res?.status !== "ok") throw new Error(JSON.stringify(res));
}

// ── Popup สิทธิประโยชน์ ──────────────────────────────────────
function BenefitsPopup({ onClose }: { onClose: () => void }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/30"
      onClick={onClose}
    >
      <div
        className="bg-white border border-border rounded-2xl w-72 shadow-xl p-5 flex flex-col gap-3"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <span className="text-sm font-bold text-text-primary">สิทธิ์ Loyal Member</span>
          <button onClick={onClose} className="text-text-muted hover:text-text-primary">✕</button>
        </div>
        <div className="flex flex-col gap-2">
          <div className="flex items-start gap-2">
            <span className="text-up text-sm">✓</span>
            <div>
              <p className="text-[12px] font-semibold text-text-primary">Fee Discount 4%</p>
              <p className="text-[11px] text-text-muted">ลด trading fee 4% สำหรับ $25M volume แรก</p>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <span className="text-brand text-sm">✓</span>
            <div>
              <p className="text-[12px] font-semibold text-text-primary">แบดจ์ Loyal Member</p>
              <p className="text-[11px] text-text-muted">สถานะพิเศษสำหรับสมาชิก SiamDEX</p>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <span className="text-brand text-sm">✓</span>
            <div>
              <p className="text-[12px] font-semibold text-text-primary">Early Access</p>
              <p className="text-[11px] text-text-muted">ได้รับ features ใหม่ก่อนใคร</p>
            </div>
          </div>
        </div>
        <p className="text-[10px] text-text-faint text-center">
          referral code: <span className="font-mono font-semibold">{REF_CODE}</span>
        </p>
      </div>
    </div>
  );
}

// ── Main Component ───────────────────────────────────────────
export default function ReferralSection() {
  const { address, isConnected } = useWalletStore();
  const [referralState, setReferralState] = useState<ReferralState | null>(null);
  const [loading, setLoading] = useState(false);
  const [joining, setJoining] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showBenefits, setShowBenefits] = useState(false);
  const [hasAgent, setHasAgent] = useState(false);

  useEffect(() => {
    if (!address || !isConnected) return;

    // เช็ค agent wallet
    setHasAgent(isTradingEnabled(address));

    // ดึง referral state
    setLoading(true);
    fetchReferralState(address)
      .then(setReferralState)
      .finally(() => setLoading(false));
  }, [address, isConnected]);

  if (!isConnected || !REF_CODE) return null;

  const isOurRef = referralState?.referredBy?.code === REF_CODE;
  const isOtherRef = referralState?.referredBy !== null &&
    referralState?.referredBy !== undefined && !isOurRef;
  const canJoin = !referralState?.referredBy;

  const handleJoin = async () => {
    if (!address) return;
    setJoining(true);
    setError(null);
    try {
      await setReferrer(address);
      const updated = await fetchReferralState(address);
      setReferralState(updated);
    } catch (e) {
      setError(e instanceof Error ? e.message : "เกิดข้อผิดพลาด");
    } finally {
      setJoining(false);
    }
  };

  return (
    <>
      <div className="bg-white border border-border rounded-xl p-4 flex flex-col gap-2">
        {/* Label + badge */}
        <div className="flex items-center justify-between">
          <div className="text-[11px] text-text-muted">สมาชิก SiamDEX</div>
          {isOurRef && (
            <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-brand/10 text-brand border border-brand/20">
              ✦ Loyal
            </span>
          )}
        </div>

        {loading ? (
          <div className="text-xl font-bold font-mono text-text-muted">—</div>
        ) : isOurRef ? (
          // ── เป็น member แล้ว ──
          <div className="flex items-end justify-between">
            <div>
              <div className="text-xl font-bold text-brand">-4% fee</div>
              <div className="text-[10px] text-text-muted mt-0.5">
                code: <span className="font-mono">{REF_CODE}</span>
              </div>
            </div>
            <button
              onClick={() => setShowBenefits(true)}
              className="text-[10px] text-brand hover:underline shrink-0"
            >
              ดูสิทธิ์ →
            </button>
          </div>
        ) : isOtherRef ? (
          // ── ต่อ ref คนอื่น ──
          <div>
            <div className="text-[12px] font-semibold text-text-secondary">
              ref: <span className="font-mono">{referralState?.referredBy?.code}</span>
            </div>
            <div className="text-[10px] text-text-muted mt-0.5">
              ผูก referral อื่นไว้แล้ว · หากต้องการสิทธิ์สมาชิก SiamDEX กรุณาใช้ wallet ใหม่
            </div>
          </div>
        ) : canJoin && !hasAgent ? (
          // ── ยังไม่ได้ Setup Trading ──
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <div className="text-[12px] text-text-muted">ยังไม่ได้เข้าร่วม</div>
              <button
                onClick={() => setShowBenefits(true)}
                className="text-[10px] text-brand hover:underline"
              >
                ดูสิทธิ์ →
              </button>
            </div>
            <div className="text-[10px] text-text-muted bg-bg-secondary rounded-lg px-2 py-1.5">
              ต้อง Setup Trading ก่อน จึงจะเข้าร่วมสมาชิกได้
            </div>
          </div>
        ) : canJoin ? (
          // ── มี agent แล้ว พร้อมเข้าร่วม ──
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <div className="text-[12px] text-text-muted">ยังไม่ได้เข้าร่วม</div>
              <button
                onClick={() => setShowBenefits(true)}
                className="text-[10px] text-brand hover:underline"
              >
                ดูสิทธิ์ →
              </button>
            </div>
            {error && (
              <p className="text-[10px] text-down">{error}</p>
            )}
            <button
              onClick={handleJoin}
              disabled={joining}
              className="w-full py-1.5 rounded-lg text-[11px] font-bold bg-brand text-white hover:opacity-80 transition-opacity disabled:opacity-60"
            >
              {joining ? "กำลัง Sign…" : "✦ เข้าร่วม"}
            </button>
          </div>
        ) : null}
      </div>

      {showBenefits && <BenefitsPopup onClose={() => setShowBenefits(false)} />}
    </>
  );
}