"use client";

import clsx from "clsx";
import { useLedgerUpdates } from "@/hooks/useLedgerUpdates";
import { useWalletStore } from "@/store/walletStore";

const EXPLORER = "https://arbiscan.io/tx/";

function fmtTime(ts: number) {
  return new Date(ts).toLocaleString("th-TH", {
    year: "2-digit",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Bangkok",
  });
}

function shortHash(hash: string) {
  return `${hash.slice(0, 8)}...${hash.slice(-6)}`;
}

function shortAddr(addr: string) {
  return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
}

type ActionMeta = {
  label: string;
  labelTh: string;
  color: string;
  sign: "+" | "-" | "";
  source: string;
  dest: string;
};

function getActionMeta(type: string, vault?: string): ActionMeta {
  switch (type) {
    case "deposit":
      return {
        label: "Deposit",
        labelTh: "ฝาก",
        color: "text-up bg-up/10",
        sign: "+",
        source: "Arbitrum",
        dest: "Hyperliquid",
      };
    case "withdraw":
      return {
        label: "Withdraw",
        labelTh: "ถอน",
        color: "text-down bg-down/10",
        sign: "-",
        source: "Hyperliquid",
        dest: "Arbitrum",
      };
    case "vaultDeposit":
      return {
        label: "Vault Deposit",
        labelTh: "ฝาก Vault",
        color: "text-brand bg-brand/10",
        sign: "-",
        source: "Account",
        dest: vault ? shortAddr(vault) : "Vault",
      };
    case "vaultWithdraw":
      return {
        label: "Vault Withdraw",
        labelTh: "ถอน Vault",
        color: "text-brand bg-brand/10",
        sign: "+",
        source: vault ? shortAddr(vault) : "Vault",
        dest: "Account",
      };
    default:
      return {
        label: type,
        labelTh: type,
        color: "text-text-muted bg-bg-tertiary",
        sign: "",
        source: "—",
        dest: "—",
      };
  }
}

export default function LedgerHistory() {
  const { isConnected } = useWalletStore();
  const entries = useLedgerUpdates();

  if (!isConnected) return null;

  return (
    <div className="bg-bg-primary">
      {entries.length === 0 ? (
        <div className="px-4 py-3 text-[11px] text-text-muted animate-pulse">
          กำลังโหลดประวัติ...
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-[11px]">
            <thead>
              <tr className="border-b border-border">
                {[
                  "เวลา",
                  "ประเภท",
                  "Source",
                  "Destination",
                  "จำนวน",
                  "Fee",
                ].map((h, i) => (
                  <th
                    key={h}
                    className={clsx(
                      "px-4 py-2 text-text-muted font-medium",
                      i === 0 ? "text-left" : "text-right",
                    )}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {entries.map((entry, i) => {
                const meta = getActionMeta(entry.type, entry.vault);
                const amount = entry.usdc ? Number(entry.usdc) : null;
                const fee = entry.fee ? Number(entry.fee) : null;

                return (
                  <tr
                    key={`${entry.hash}-${i}`}
                    className="border-b border-border last:border-0 hover:bg-bg-secondary transition-colors"
                  >
                    {/* เวลา */}
                    <td className="px-4 py-2 text-text-muted whitespace-nowrap gap-1.5 font-mono">
                      <div className="flex items-center gap-1.5">
                        {fmtTime(entry.time)}
                        <a
                          href={`${EXPLORER}${entry.hash}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          title={
                            entry.hash
                              ? `Tx: ${entry.hash.slice(0, 10)}...`
                              : "ดูบน Explorer"
                          }
                          className="text-text-faint hover:text-brand transition-colors"
                        >
                          <svg
                            className="w-3 h-3"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                            />
                          </svg>
                        </a>
                      </div>
                    </td>

                    {/* ประเภท */}
                    <td className="px-4 py-2 text-right">
                      <span
                        className={clsx(
                          "px-2 py-0.5 rounded text-[10px] font-semibold",
                          meta.color,
                        )}
                      >
                        {meta.labelTh}
                      </span>
                    </td>

                    {/* Source */}
                    <td className="px-4 py-2 text-right font-mono text-text-muted">
                      {meta.source}
                    </td>

                    {/* Destination */}
                    <td className="px-4 py-2 text-right font-mono text-text-muted">
                      {meta.dest}
                    </td>

                    {/* จำนวน */}
                    <td
                      className={clsx(
                        "px-4 py-2 text-right font-mono font-semibold",
                        meta.sign === "+"
                          ? "text-up"
                          : meta.sign === "-"
                            ? "text-down"
                            : "text-text-primary",
                      )}
                    >
                      {amount !== null
                        ? `${meta.sign}$${amount.toLocaleString(undefined, {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                          })}`
                        : "—"}
                    </td>

                    {/* Fee */}
                    <td className="px-4 py-2 text-right font-mono text-text-muted">
                      {fee ? `-$${fee.toFixed(2)}` : "—"}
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
