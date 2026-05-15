"use client";

import clsx from "clsx";
import { useLiveOrderBook, type BookLevel } from "@/hooks/useLiveOrderBook";

function formatPrice(price: number): string {
  const str = price.toString();
  const decimals = str.includes(".") ? str.split(".")[1].length : 0;
  return price.toLocaleString(undefined, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

function BookRow({
  level,
  side,
  maxSize,
  tall = false,
}: {
  level: BookLevel;
  side: "ask" | "bid";
  maxSize: number;
  tall?: boolean;
}) {
  const pct = maxSize > 0 ? (level.size / maxSize) * 100 : 0;

  return (
    <div
      className={clsx(
        "relative flex justify-between px-3 items-center w-full",
        tall ? "h-8" : "flex-1"
      )}
    >
      <div
        className="absolute inset-y-0 right-0 opacity-10 transition-all duration-300"
        style={{
          width: `${pct}%`,
          backgroundColor: side === "ask" ? "#dc2626" : "#16a34a",
        }}
      />
      <span
        className={clsx(
          "font-mono relative z-10",
          tall ? "text-[13px]" : "text-[11px]",
          side === "ask" ? "text-down" : "text-up"
        )}
      >
        {formatPrice(level.price)}
      </span>
      <span
        className={clsx(
          "font-mono text-text-secondary relative z-10",
          tall ? "text-[13px]" : "text-[11px]"
        )}
      >
        {level.size.toFixed(4)}
      </span>
    </div>
  );
}

// ─── Desktop OrderBook ───────────────────────────────────────────────────────
function DesktopOrderBook({
  asks,
  bids,
  midPrice,
}: {
  asks: BookLevel[];
  bids: BookLevel[];
  midPrice: string | null;
}) {
  const slicedAsks = asks.slice(0, 7);
  const slicedBids = bids.slice(0, 7);
  const maxSize = Math.max(
    ...slicedAsks.map((a) => a.size),
    ...slicedBids.map((b) => b.size),
    0.001
  );

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <div className="px-2 py-2 border-b border-border shrink-0">
        <span className="text-[11px] font-semibold text-text-muted tracking-wide">
          ORDER BOOK
        </span>
      </div>
      <div className="flex justify-between px-2 py-1 shrink-0">
        <span className="text-[10px] text-text-faint">ราคา (USDC)</span>
        <span className="text-[10px] text-text-faint">จำนวน</span>
      </div>
      <div className="flex flex-col-reverse flex-1 min-h-0">
        {slicedAsks.map((ask) => (
          <BookRow key={ask.price} level={ask} side="ask" maxSize={maxSize} />
        ))}
      </div>
      <div className="flex justify-center py-1.5 border-y border-border shrink-0">
        <span className="text-sm font-bold font-mono text-text-primary">
          {midPrice ?? "—"}
        </span>
      </div>
      <div className="flex flex-col flex-1 min-h-0">
        {slicedBids.map((bid) => (
          <BookRow key={bid.price} level={bid} side="bid" maxSize={maxSize} />
        ))}
      </div>
    </div>
  );
}

// ─── Mobile OrderBook ────────────────────────────────────────────────────────
function MobileOrderBook({
  asks,
  bids,
  midPrice,
}: {
  asks: BookLevel[];
  bids: BookLevel[];
  midPrice: string | null;
}) {
  const slicedAsks = asks.slice(0, 12);
  const slicedBids = bids.slice(0, 12);
  const maxSize = Math.max(
    ...slicedAsks.map((a) => a.size),
    ...slicedBids.map((b) => b.size),
    0.001
  );

  return (
    <div className="flex flex-col h-full overflow-hidden bg-bg-primary">

      {/* Column headers */}
      {/* <div className="flex justify-between px-3 py-2 border-b border-border shrink-0">
        <span className="text-[11px] font-semibold text-text-faint">ราคา (USDC)</span>
        <span className="text-[11px] font-semibold text-text-faint">จำนวน</span>
      </div> */}

      {/* Two-column layout: asks left, bids right */}
      <div className="flex flex-1 min-h-0 overflow-hidden">
        {/* Bids — ราคาซื้อ (เขียว) */}
        <div className="flex-1 flex flex-col overflow-hidden">
          <div className="px-3 py-1.5 border-b border-border shrink-0">
            <span className="text-[10px] font-bold text-up tracking-wide">BUY</span>
          </div>
          <div className="flex flex-col overflow-y-auto flex-1">
            {slicedBids.map((bid) => (
              <BookRow
                key={bid.price}
                level={bid}
                side="bid"
                maxSize={maxSize}
                tall
              />
            ))}
          </div>
        </div>
        
        {/* Asks — ราคาขาย (แดง) */}
        <div className="flex-1 flex flex-col border-r border-border overflow-hidden">
          <div className="px-3 py-1.5 border-b border-border shrink-0">
            <span className="text-[10px] font-bold text-down tracking-wide">SELL</span>
          </div>
          <div className="flex flex-col overflow-y-auto flex-1">
            {slicedAsks.map((ask) => (
              <BookRow
                key={ask.price}
                level={ask}
                side="ask"
                maxSize={maxSize}
                tall
              />
            ))}
          </div>
        </div>
      </div>

      {/* Mid price — fixed ด้านล่าง */}
      {/* <div className="flex items-center justify-between px-4 py-2.5
                      border-t border-border shrink-0 bg-bg-secondary">
        <span className="text-[11px] text-text-faint">Mark Price</span>
        <span className="text-base font-bold font-mono text-text-primary">
          {midPrice
            ? `$${Number(midPrice).toLocaleString()}`
            : "—"}
        </span>
      </div> */}
    </div>
  );
}

// ─── Export ─────────────────────────────────────────────────────────────────
export default function OrderBook({
  asset,
  midPrice,
  mobile = false,
}: {
  asset: string;
  midPrice: string | null;
  mobile?: boolean;
}) {
  const { asks, bids } = useLiveOrderBook(asset);

  if (mobile) {
    return <MobileOrderBook asks={asks} bids={bids} midPrice={midPrice} />;
  }

  return <DesktopOrderBook asks={asks} bids={bids} midPrice={midPrice} />;
}