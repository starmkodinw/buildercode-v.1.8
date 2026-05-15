"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import ConnectWalletButton from "@/components/common/ConnectWalletButton";
import DepositWithdrawModal from "@/components/trade/DepositWithdrawModal";
import { useWalletStore } from "@/store/walletStore";

export default function TradeTopBar() {
  const { isConnected } = useWalletStore();
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const handler = () => setShowModal(true);
    window.addEventListener("hl:open:deposit", handler);
    return () => window.removeEventListener("hl:open:deposit", handler);
  }, []);

  return (
    <>
      <header
        className="h-12 bg-[#080c14]/95 backdrop-blur-xl
                          border-b border-white/5
                          flex items-center justify-between px-4 shrink-0
                           relative z-50"
      >
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/siamdex.webp"
            alt="SiamDEX"
            width={26}
            height={26}
            className="rounded-lg"
          />
          <span className="text-[15px] font-bold tracking-tight text-white">
            Siam<span className="text-blue-400">DEX</span>
          </span>
        </Link>

        <div className="flex items-center gap-2">
          {isConnected && (
            <button
              onClick={() => setShowModal(true)}
              className="text-xs font-semibold px-3 py-2 rounded-xl
                         border border-white/20 text-white/60
                         hover:bg-white/5 hover:text-white/90
                         transition-all duration-200"
            >
              ฝาก / ถอน
            </button>
          )}
          <ConnectWalletButton />
        </div>
      </header>

      {showModal && (
        <DepositWithdrawModal onClose={() => setShowModal(false)} />
      )}
    </>
  );
}
