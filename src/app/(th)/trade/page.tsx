"use client";

import { useState, useEffect } from "react";
import { useLivePrices } from "@/hooks/useLivePrices";
import AssetSelector from "@/components/trade/AssetSelector";
import PriceHeader from "@/components/trade/PriceHeader";
import TradingViewChart from "@/components/trade/TradingViewChart";
import OrderForm from "@/components/trade/OrderForm";
import OrderBook from "@/components/trade/OrderBook";
import OpenOrders from "@/components/trade/OpenOrders";
import OpenOrdersList from "@/components/trade/Limitorderslist";
import TradeHistory from "@/components/trade/TradeHistory";
import TradingProvider from "@/components/trade/Tradingprovider";
import LiveTicker from "@/components/trade/LiveTicker";
import LedgerHistory from "@/components/trade/LedgerHistory";

type BottomTab = "positions" | "orders" | "history" | "ledger";
type MobileTab = "chart" | "order" | "orderbook";

export default function TradePage({
  locale = "th",
}: {
  locale?: "th" | "en" | "lo"
}) {
  const [selected, setSelected] = useState("BTC");
  const [bottomTab, setBottomTab] = useState<BottomTab>("positions");
  const [mobileTab, setMobileTab] = useState<MobileTab>("chart");
  const prices = useLivePrices();

  const [hip3Price, setHip3Price] = useState<string | null>(null);
  const isHip3 = selected.includes(":");

  useEffect(() => {
    if (!isHip3) { setHip3Price(null); return; }
    const [dexName, ticker] = selected.split(":");
    const load = async () => {
      const res = await fetch(`${process.env.NEXT_PUBLIC_HL_API_URL}/info`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "metaAndAssetCtxs", dex: dexName }),
      }).then((r) => r.json()).catch(() => null);
      const dexMeta = res?.[0]?.universe ?? [];
      const dexCtxs = res?.[1] ?? [];
      const idx = dexMeta.findIndex((a: any) => a.name === ticker || a.name === selected);
      if (idx !== -1) setHip3Price(dexCtxs[idx]?.markPx ?? null);
    };
    load();
    const id = setInterval(load, 5000);
    return () => clearInterval(id);
  }, [selected, isHip3]);

  const price = isHip3 ? hip3Price : (prices[selected] ?? null);

  const tabs: { key: BottomTab; label: string }[] = [
    { key: "positions", label: "Positions" },
    { key: "orders",    label: "Open Orders" },
    { key: "history",   label: "ประวัติ" },
    { key: "ledger",    label: "ฝาก/ถอน" },
  ];

  return (
    <TradingProvider asset={selected}>
      <div className="flex flex-col h-full">
        <LiveTicker />
        <AssetSelector selected={selected} onSelect={setSelected} />
        <PriceHeader asset={selected} price={price} locale={locale} />

        {/* ─── DESKTOP layout (md+) ─── */}
        <div className="hidden md:flex flex-1 overflow-hidden min-h-0">
          <div className="flex flex-col flex-1 border-r border-border min-w-0 overflow-hidden">
            <div className="flex flex-1 min-h-0 overflow-hidden">
              <div className="flex-1 border-r border-border min-w-0">
                <TradingViewChart symbol={selected} />
              </div>
              <div className="w-[220px] shrink-0 bg-bg-primary overflow-hidden">
                <OrderBook asset={selected} midPrice={price} />
              </div>
            </div>

            <div className="h-[240px] shrink-0 border-t border-border flex flex-col bg-white">
              <div className="flex items-center border-b border-border shrink-0">
                {tabs.map((t) => (
                  <button
                    key={t.key}
                    onClick={() => setBottomTab(t.key)}
                    className={`px-4 py-2 text-[11px] font-semibold transition-colors border-b-2 ${
                      bottomTab === t.key
                        ? "border-text-primary text-text-primary"
                        : "border-transparent text-text-muted hover:text-text-secondary"
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
              <div className="flex-1 overflow-y-auto">
                {bottomTab === "positions" && <OpenOrders onSelect={setSelected} />}
                {bottomTab === "orders"    && <OpenOrdersList asset={selected} />}
                {bottomTab === "history"   && <TradeHistory asset={selected} />}
                {bottomTab === "ledger"    && <LedgerHistory />}
              </div>
            </div>
          </div>

          <div className="w-[240px] shrink-0 bg-bg-primary overflow-y-auto">
            <OrderForm asset={selected} price={price} />
          </div>
        </div>

        {/* ─── MOBILE layout ─── */}
        <div className="flex md:hidden flex-col flex-1 overflow-hidden min-h-0">

          {/* Tab switcher: กราฟ / สั่งซื้อ */}
          <div className="flex border-b border-border shrink-0 bg-bg-primary">
            {[
              { key: "chart" as MobileTab, label: "กราฟ" },
              { key: "orderbook" as MobileTab, label: "Order Book" },
              { key: "order" as MobileTab, label: "สั่งซื้อ / ขาย" },
            ].map((t) => (
              <button
                key={t.key}
                onClick={() => setMobileTab(t.key)}
                className={`flex-1 py-2.5 text-xs font-semibold border-b-2 transition-colors ${
                  mobileTab === t.key
                    ? "border-text-primary text-text-primary"
                    : "border-transparent text-text-muted hover:text-text-secondary"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* Chart tab */}
          {mobileTab === "chart" && (
            <div className="flex flex-col flex-1 overflow-hidden min-h-0">
              {/* Chart — fixed height */}
              <div className="h-[280px] shrink-0 border-b border-border">
                <TradingViewChart symbol={selected} />
              </div>

              {/* Bottom tabs */}
              <div className="flex border-b border-border shrink-0 bg-bg-primary overflow-x-auto">
                {tabs.map((t) => (
                  <button
                    key={t.key}
                    onClick={() => setBottomTab(t.key)}
                    className={`px-3 py-2 text-[11px] font-semibold whitespace-nowrap border-b-2 transition-colors ${
                      bottomTab === t.key
                        ? "border-text-primary text-text-primary"
                        : "border-transparent text-text-muted hover:text-text-secondary"
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              <div className="flex-1 overflow-y-auto">
                {bottomTab === "positions" && <OpenOrders onSelect={setSelected} />}
                {bottomTab === "orders"    && <OpenOrdersList asset={selected} />}
                {bottomTab === "history"   && <TradeHistory asset={selected} />}
                {bottomTab === "ledger"    && <LedgerHistory />}
              </div>
            </div>
          )}

          {/* orderbook tab */}
          {mobileTab === "orderbook" && (
            <div className="flex flex-col flex-1 overflow-hidden min-h-0">
              {/* Chart — fixed height */}
              <div className="h-[280px] shrink-0 border-b border-border">
                <OrderBook asset={selected} midPrice={price} mobile />
              </div>

              {/* Bottom tabs */}
              <div className="flex border-b border-border shrink-0 bg-bg-primary overflow-x-auto">
                {tabs.map((t) => (
                  <button
                    key={t.key}
                    onClick={() => setBottomTab(t.key)}
                    className={`px-3 py-2 text-[11px] font-semibold whitespace-nowrap border-b-2 transition-colors ${
                      bottomTab === t.key
                        ? "border-text-primary text-text-primary"
                        : "border-transparent text-text-muted hover:text-text-secondary"
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              <div className="flex-1 overflow-y-auto">
                {bottomTab === "positions" && <OpenOrders onSelect={setSelected} />}
                {bottomTab === "orders"    && <OpenOrdersList asset={selected} />}
                {bottomTab === "history"   && <TradeHistory asset={selected} />}
                {bottomTab === "ledger"    && <LedgerHistory />}
              </div>
            </div>
          )}

          {/* Order tab */}
          {mobileTab === "order" && (
            <div className="flex-1 overflow-y-auto">
              <OrderForm asset={selected} price={price} />
            </div>
          )}
        </div>

      </div>
    </TradingProvider>
  );
}