"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { useWalletStore } from "@/store/walletStore";
import ReferralSection from "@/components/trade/ReferralSection";
import { useTradingStore } from "@/store/tradingStore";
import TradingProvider from "@/components/trade/Tradingprovider";

const BASE_URL = process.env.NEXT_PUBLIC_HL_API_URL!;

type Period = "day" | "week" | "month" | "allTime";
const PERIODS: { key: Period; label: string }[] = [
  { key: "day",     label: "1D" },
  { key: "week",    label: "7D" },
  { key: "month",   label: "30D" },
  { key: "allTime", label: "All" },
];

interface PortfolioData {
  pnlHistory: [number, string][];
  accountValueHistory: [number, string][];
  vlm: string;
}

async function apiFetch(body: object) {
  const res = await fetch(`${BASE_URL}/info`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  return res.json();
}

// ── Stepped Line Chart ──────────────────────────────────────
interface ChartPoint { ts: number; val: number; }

function SteppedLineChart({ points, positive }: {
  points: ChartPoint[];
  positive: boolean;
}) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [tooltip, setTooltip] = useState<{
    x: number; y: number; ts: number; val: number;
  } | null>(null);

  if (points.length < 2) return (
    <div className="w-full h-full flex items-center justify-center text-[11px] text-text-muted">
      ไม่มีข้อมูล
    </div>
  );

  const W = 800;
  const H = 220;
  const PAD = { top: 20, right: 16, bottom: 20, left: 40 };
  const chartW = W - PAD.left - PAD.right;
  const chartH = H - PAD.top - PAD.bottom;

  const vals = points.map(p => p.val);
  const minVal = Math.min(...vals);
  const maxVal = Math.max(...vals);
  const range = maxVal - minVal || 1;

  const toX = (i: number) => PAD.left + (i / (points.length - 1)) * chartW;
  const toY = (v: number) => PAD.top + chartH - ((v - minVal) / range) * chartH;

  const color = positive ? "#22c55e" : "#ef4444";
  const fillColor = positive ? "#22c55e15" : "#ef444415";

  const lineParts: string[] = [`M ${toX(0)},${toY(points[0].val)}`];
  for (let i = 1; i < points.length; i++) {
    lineParts.push(`H ${toX(i)}`);
    lineParts.push(`V ${toY(points[i].val)}`);
  }
  const linePath = lineParts.join(" ");
  const areaPath = [
    linePath,
    `H ${toX(points.length - 1)}`,
    `V ${PAD.top + chartH}`,
    `H ${toX(0)}`,
    "Z",
  ].join(" ");

  const yTicks = 4;
  const yLabels = Array.from({ length: yTicks + 1 }, (_, i) => {
    const val = minVal + (range * i) / yTicks;
    return { val, y: toY(val) };
  });

  const zeroY = toY(0);
  const showZero = minVal < 0 && maxVal > 0;

  const handleMouseMove = useCallback((e: React.MouseEvent<SVGSVGElement>) => {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const scaleX = W / rect.width;
    const mouseX = (e.clientX - rect.left) * scaleX;
    const idx = Math.max(0, Math.min(
      points.length - 1,
      Math.round(((mouseX - PAD.left) / chartW) * (points.length - 1))
    ));
    const pt = points[idx];
    setTooltip({ x: toX(idx), y: toY(pt.val), ts: pt.ts, val: pt.val });
  }, [points]);

  const tooltipDate = tooltip
    ? new Date(tooltip.ts).toLocaleDateString("th-TH", {
        year: "numeric", month: "short", day: "numeric",
        timeZone: "Asia/Bangkok",
      })
    : "";

  return (
    <svg
      ref={svgRef}
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="none"
      className="w-full h-full cursor-crosshair"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTooltip(null)}
    >
      {showZero && (
        <line x1={PAD.left} y1={zeroY} x2={PAD.left + chartW} y2={zeroY}
          stroke="#d1d5db" strokeWidth="1" strokeDasharray="4,3" />
      )}
      <path d={areaPath} fill={fillColor} />
      <path d={linePath} fill="none" stroke={color} strokeWidth="1.5" strokeLinejoin="miter" />
      {yLabels.map(({ val, y }, i) => (
        <text key={i} x={PAD.left - 6} y={y + 4}
          textAnchor="end" fontSize="9" fill="#9ca3af"
          fontFamily="JetBrains Mono, monospace">
          {val >= 0 ? "+" : ""}{val.toFixed(0)}
        </text>
      ))}
      {tooltip && (
        <>
          <line x1={tooltip.x} y1={PAD.top} x2={tooltip.x} y2={PAD.top + chartH}
            stroke="#6b7280" strokeWidth="1" />
          <circle cx={tooltip.x} cy={tooltip.y} r="4"
            fill={color} stroke="white" strokeWidth="1.5" />
          {(() => {
            const boxW = 160; const boxH = 36;
            const bx = tooltip.x + 10 > W - PAD.right - boxW
              ? tooltip.x - boxW - 10 : tooltip.x + 10;
            const by = Math.max(PAD.top, Math.min(tooltip.y - boxH / 2, PAD.top + chartH - boxH));
            return (
              <g>
                <rect x={bx} y={by} width={boxW} height={boxH} rx="4" fill="#000" opacity="1" />
                <text x={bx + 8} y={by + 13} fontSize="9" fill="white"
                  fontFamily="JetBrains Mono, monospace">{tooltipDate}</text>
                <text x={bx + 8} y={by + 27} fontSize="10" fontWeight="bold"
                  fill={tooltip.val >= 0 ? "#22c55e" : "#ef4444"}
                  fontFamily="JetBrains Mono, monospace">
                  {tooltip.val >= 0 ? "+" : ""}${tooltip.val.toFixed(2)}
                </text>
              </g>
            );
          })()}
        </>
      )}
    </svg>
  );
}

// ── Stat Card ───────────────────────────────────────────────
function StatCard({ label, value, positive, compact = false }: {
  label: string;
  value: string;
  positive?: boolean;
  compact?: boolean;
}) {
  return (
    <div className="bg-white border border-border rounded-xl p-3 sm:p-4">
      <div className="text-[10px] sm:text-[11px] text-text-muted mb-1 leading-tight">
        {label}
      </div>
      <div className={`font-bold font-mono leading-tight ${
        compact ? "text-base sm:text-xl" : "text-lg sm:text-xl"
      } ${
        positive === undefined ? "text-text-primary" :
        positive ? "text-up" : "text-down"
      }`}>
        {value}
      </div>
    </div>
  );
}

// ── Page ────────────────────────────────────────────────────
export default function PortfolioPage() {
  const { address, isConnected } = useWalletStore();
  const positions = useTradingStore((s) => s.positions);

  const [period, setPeriod] = useState<Period>("allTime");
  const [portfolioData, setPortfolioData] =
    useState<Record<Period, PortfolioData> | null>(null);
  const [loading, setLoading] = useState(false);

  const unrealizedPnl = positions.reduce(
    (sum, p) => sum + Number(p.position.unrealizedPnl), 0
  );

  useEffect(() => {
    if (!address || !isConnected) return;
    setLoading(true);
    apiFetch({ type: "portfolio", user: address.toLowerCase() })
      .then((raw: any) => {
        if (!Array.isArray(raw)) return;
        const portfolio = {} as Record<Period, PortfolioData>;
        for (const [key, val] of raw as [string, PortfolioData][]) {
          portfolio[key as Period] = val;
        }
        setPortfolioData(portfolio);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [address, isConnected]);

  const currentData = portfolioData?.[period];
  const pnlHistory = currentData?.pnlHistory ?? [];
  const accountHistory = currentData?.accountValueHistory ?? [];

  const periodPnl = pnlHistory.length > 0
    ? Number(pnlHistory[pnlHistory.length - 1][1]) : 0;
  const totalEquity = accountHistory.length > 0
    ? Number(accountHistory[accountHistory.length - 1][1]) : 0;
  const volume = currentData ? Number(currentData.vlm) : 0;

  const chartPoints = pnlHistory.map(([ts, val]) => ({
    ts, val: Number(val),
  }));

  const fmt = (v: number) =>
    `${v >= 0 ? "+" : "-"}$${Math.abs(v).toLocaleString(undefined, {
      minimumFractionDigits: 2, maximumFractionDigits: 2,
    })}`;
  const fmtVol = (v: number) =>
    `$${v.toLocaleString(undefined, {
      minimumFractionDigits: 2, maximumFractionDigits: 2,
    })}`;

  if (!isConnected) {
    return (
      <div className="flex items-center justify-center h-full text-text-muted text-sm px-6 text-center">
        เชื่อมต่อกระเป๋าก่อนเพื่อดู Portfolio
      </div>
    );
  }

  return (
    <TradingProvider asset="BTC">
      <div className="flex flex-col h-full overflow-y-auto bg-bg-primary
                      p-4 sm:p-6 gap-4 sm:gap-6">

        <h1 className="text-lg sm:text-xl font-bold text-text-primary">
          Portfolio
        </h1>

        {/* Stats grid — 2 cols mobile, 5 cols desktop */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2 sm:gap-3">
          <StatCard
            label="มูลค่าพอร์ต"
            value={`$${totalEquity.toLocaleString(undefined, {
              minimumFractionDigits: 2, maximumFractionDigits: 2,
            })}`}
            compact
          />
          <StatCard
            label="กำไร/ขาดทุนลอยตัว"
            value={fmt(unrealizedPnl)}
            positive={unrealizedPnl >= 0}
            compact
          />
          <StatCard
            label={`PnL (${PERIODS.find(p => p.key === period)?.label})`}
            value={fmt(periodPnl)}
            positive={periodPnl >= 0}
            compact
          />
          <StatCard
            label={`Volume (${PERIODS.find(p => p.key === period)?.label})`}
            value={fmtVol(volume)}
            compact
          />
          {/* Referral span full width on mobile */}
          <div className="col-span-2 sm:col-span-1">
            <ReferralSection />
          </div>
        </div>

        {/* Chart */}
        <div className="bg-white border border-border rounded-xl overflow-hidden">

          {/* Chart header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between
                          gap-2 px-4 py-3 border-b border-border">
            <span className="text-xs sm:text-sm font-semibold text-text-primary">
              กำไรขาดทุนสะสม (Cumulative PnL)
            </span>

            {/* Period selector */}
            <div className="flex gap-1">
              {PERIODS.map((p) => (
                <button
                  key={p.key}
                  onClick={() => setPeriod(p.key)}
                  className={`flex-1 sm:flex-none px-3 py-1.5 text-[11px] font-semibold
                              rounded-lg transition-colors ${
                    period === p.key
                      ? "bg-bg-tertiary text-text-primary border border-border"
                      : "text-text-muted hover:text-text-primary"
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {/* Chart area — สูงขึ้นนิดบน mobile */}
          <div className="h-[220px] sm:h-[300px]">
            {loading ? (
              <div className="w-full h-full flex items-center justify-center">
                <span className="text-[11px] text-text-muted">กำลังโหลด...</span>
              </div>
            ) : (
              <SteppedLineChart points={chartPoints} positive={periodPnl >= 0} />
            )}
          </div>
        </div>
      </div>
    </TradingProvider>
  );
}