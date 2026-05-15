"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import {
  createChart,
  IChartApi,
  ISeriesApi,
  CandlestickSeries,
  HistogramSeries,
  createSeriesMarkers,
  SeriesMarker,
  Time,
  CrosshairMode,
  LineStyle,
} from "lightweight-charts";
import { useWalletStore } from "@/store/walletStore";
import { useTradingStore } from "@/store/tradingStore";
import { hlWS } from "@/lib/hl/websocket";

const BASE_URL = process.env.NEXT_PUBLIC_HL_API_URL!;
const TZ_OFFSET = 7 * 60 * 60;

const INTERVALS = ["1m", "5m", "15m", "1h", "4h", "1d"] as const;
type Interval = (typeof INTERVALS)[number];

const INTERVAL_MS: Record<Interval, number> = {
  "1m": 60 * 1000,
  "5m": 5 * 60 * 1000,
  "15m": 15 * 60 * 1000,
  "1h": 60 * 60 * 1000,
  "4h": 4 * 60 * 60 * 1000,
  "1d": 24 * 60 * 60 * 1000,
};

interface Candle {
  t: number;
  T: number;
  o: string;
  h: string;
  l: string;
  c: string;
  v: string;
}

async function fetchCandles(
  coin: string,
  interval: string,
  startTime: number,
  endTime: number,
): Promise<Candle[]> {
  const res = await fetch(`${BASE_URL}/info`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      type: "candleSnapshot",
      req: { coin, interval, startTime, endTime },
    }),
  });
  return res.json();
}

interface Props {
  symbol: string;
}

export default function TradingViewChart({ symbol }: Props) {
  const { address, isConnected } = useWalletStore();

  const storeFills = useTradingStore((s) => s.fills);
  const storePositions = useTradingStore((s) => s.positions);
  const storeOrders = useTradingStore((s) => s.openOrders);

  const storeFillsRef = useRef(storeFills);
  const storePositionsRef = useRef(storePositions);
  const storeOrdersRef = useRef(storeOrders);
  const lastCandlesRef = useRef<Candle[]>([]);
  const selectedIntervalRef = useRef<Interval>("15m");

  useEffect(() => { storeFillsRef.current = storeFills; }, [storeFills]);
  useEffect(() => { storePositionsRef.current = storePositions; }, [storePositions]);
  useEffect(() => { storeOrdersRef.current = storeOrders; }, [storeOrders]);

  const containerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const candleSeriesRef = useRef<ISeriesApi<"Candlestick"> | null>(null);
  const volumeSeriesRef = useRef<ISeriesApi<"Histogram"> | null>(null);
  const markersRef = useRef<ReturnType<typeof createSeriesMarkers<Time>> | null>(null);
  const priceLineRefs = useRef<any[]>([]);
  const [selectedInterval, setSelectedInterval] = useState<Interval>("15m");
  const [loading, setLoading] = useState(false);

  useEffect(() => { selectedIntervalRef.current = selectedInterval; }, [selectedInterval]);

  const symbolRef = useRef(symbol);
  useEffect(() => { symbolRef.current = symbol; }, [symbol]);

  // ── สร้าง chart ครั้งเดียว ──
  useEffect(() => {
    if (!containerRef.current) return;

    const chart = createChart(containerRef.current, {
      layout: {
        background: { color: "#ffffff" },
        textColor: "#374151",
        fontFamily: "JetBrains Mono, monospace",
        attributionLogo: false,
      },
      grid: {
        vertLines: { color: "#f3f4f6" },
        horzLines: { color: "#f3f4f6" },
      },
      crosshair: {
        mode: CrosshairMode.Normal,
        vertLine: { color: "#9ca3af", labelBackgroundColor: "#f9fafb" },
        horzLine: { color: "#9ca3af", labelBackgroundColor: "#f9fafb" },
      },
      rightPriceScale: {
        borderColor: "#e5e7eb",
        scaleMargins: { top: 0.1, bottom: 0.25 },
      },
      timeScale: {
        borderColor: "#e5e7eb",
        timeVisible: true,
        secondsVisible: false,
      },
    });

    const candleSeries = chart.addSeries(CandlestickSeries, {
      upColor: "#26A69A",
      downColor: "#F05350",
      borderUpColor: "#26A69A",
      borderDownColor: "#F05350",
      wickUpColor: "#26A69A",
      wickDownColor: "#F05350",
    });

    const volumeSeries = chart.addSeries(HistogramSeries, {
      priceFormat: { type: "volume" },
      priceScaleId: "volume",
      lastValueVisible: false,
      priceLineVisible: false,
    });
    chart.priceScale("volume").applyOptions({
      scaleMargins: { top: 0.82, bottom: 0 },
      visible: false,
    });

    chartRef.current = chart;
    candleSeriesRef.current = candleSeries;
    volumeSeriesRef.current = volumeSeries;

    // ── Tooltip ──
    const tooltip = document.createElement("div");
    tooltip.style.cssText = [
      "position: absolute",
      "display: none",
      "z-index: 100",
      "background: rgba(15,15,13,0.85)",
      "color: white",
      "font-size: 11px",
      "font-family: 'JetBrains Mono', monospace",
      "padding: 5px 8px",
      "border-radius: 6px",
      "pointer-events: none",
      "white-space: nowrap",
      "line-height: 1.6",
    ].join(";");
    containerRef.current.style.position = "relative";
    containerRef.current.appendChild(tooltip);

    chart.subscribeCrosshairMove((param) => {
      if (!param.point || !param.time) {
        tooltip.style.display = "none";
        return;
      }

      const barTimeSec = param.time as number;
      const intervalSec = INTERVAL_MS[selectedIntervalRef.current] / 1000;
      const fills = storeFillsRef.current.filter(
        (f) => f.coin === symbolRef.current,
      );

      const matched = fills.filter((f) => {
        const t = Math.floor(f.time / 1000) + TZ_OFFSET;
        const bar = Math.floor(t / intervalSec) * intervalSec;
        return bar === barTimeSec;
      });

      if (matched.length === 0) {
        tooltip.style.display = "none";
        return;
      }

      const lines = matched.map((f) => {
        const isLiq = !!(f as any).liquidation?.liquidatedUser;
        const price = `$${Number(f.px).toLocaleString()}`;
        return `${f.dir} at ${price}${isLiq ? "  (Liq.)" : ""}`;
      });

      tooltip.innerHTML = lines.join("<br/>");
      tooltip.style.display = "block";

      const container = containerRef.current;
      if (!container) return;
      const { width } = container.getBoundingClientRect();
      const x = param.point.x + 14;
      const y = param.point.y - 10;
      tooltip.style.left = `${Math.min(x, width - 160)}px`;
      tooltip.style.top = `${Math.max(y, 4)}px`;
    });

    const resizeObserver = new ResizeObserver((entries) => {
      if (!entries[0]) return;
      const { width, height } = entries[0].contentRect;
      chart.applyOptions({ width, height });
    });
    resizeObserver.observe(containerRef.current);

    return () => {
      resizeObserver.disconnect();
      tooltip.remove();
      if (markersRef.current) {
        markersRef.current.detach();
        markersRef.current = null;
      }
      chart.remove();
      chartRef.current = null;
      candleSeriesRef.current = null;
      volumeSeriesRef.current = null;
    };
  }, []);

  // ── drawOverlays ──
  const drawOverlays = useCallback(
    (candles: Candle[], intervalSec: number) => {
      if (!candleSeriesRef.current) return;

      const candleStartTime = Math.floor(candles[0].t / 1000) + TZ_OFFSET;
      const candleEndTime = Math.floor(candles[candles.length - 1].t / 1000) + TZ_OFFSET;

      if (markersRef.current) { markersRef.current.detach(); markersRef.current = null; }
      priceLineRefs.current.forEach((pl) => {
        try { candleSeriesRef.current?.removePriceLine(pl); } catch {}
      });
      priceLineRefs.current = [];

      // Fill markers
      const fills = storeFillsRef.current.filter((f) => f.coin === symbol);
      if (fills.length > 0 && candleSeriesRef.current) {
        const markers: SeriesMarker<Time>[] = fills
          .filter((f) => {
            const t = Math.floor(f.time / 1000) + TZ_OFFSET;
            return t >= candleStartTime && t <= candleEndTime + intervalSec;
          })
          .map((f) => {
            const isBuy = f.side === "B";
            const isLiquidation = !!(f as any).liquidation?.liquidatedUser;
            const fillTimeSec = Math.floor(f.time / 1000) + TZ_OFFSET;
            const barTime = Math.floor(fillTimeSec / intervalSec) * intervalSec;
            const finalTime = Math.min(barTime, candleEndTime) as Time;

            let position: "aboveBar" | "belowBar";
            let color: string;
            let shape: "arrowUp" | "arrowDown" | "circle";

            if (isLiquidation) {
              position = isBuy ? "aboveBar" : "belowBar";
              color = isBuy ? "#26A69A" : "#F05350";
              shape = isBuy ? "arrowDown" : "arrowUp";
            } else {
              position = isBuy ? "belowBar" : "aboveBar";
              color = isBuy ? "#26A69A" : "#F05350";
              shape = isBuy ? "arrowUp" : "arrowDown";
            }

            return {
              time: finalTime,
              position,
              color,
              shape,
              size: 1,
            } as SeriesMarker<Time>;
          })
          .sort((a, b) => (a.time as number) - (b.time as number));

        if (markers.length > 0) {
          markersRef.current = createSeriesMarkers(candleSeriesRef.current, markers);
        }
      }

      if (!candleSeriesRef.current) return;

      // Entry + Liq lines
      const pos = storePositionsRef.current.find(
        (p: any) => p.position?.coin === symbol && Number(p.position?.szi) !== 0,
      ) as any;
      if (pos) {
        const entryPx = Number(pos.position.entryPx);
        const liqPx = Number(pos.position.liquidationPx);
        const isLong = Number(pos.position.szi) > 0;

        priceLineRefs.current.push(candleSeriesRef.current.createPriceLine({
          price: entryPx,
          color: isLong ? "#26A69A" : "#F05350",
          lineWidth: 1, lineStyle: LineStyle.Dashed,
          axisLabelVisible: true, title: "Entry",
        }));

        if (liqPx > 0) {
          priceLineRefs.current.push(candleSeriesRef.current.createPriceLine({
            price: liqPx,
            color: "#dc2626",
            lineWidth: 1, lineStyle: LineStyle.Solid,
            axisLabelVisible: true, title: "Liq.",
          }));
        }
      }

      // Limit orders
      const symbolOrders = storeOrdersRef.current.filter((o: any) => o.coin === symbol);
      for (const o of symbolOrders.filter((o: any) => !o.isPositionTpsl)) {
        if (!candleSeriesRef.current) break;
        priceLineRefs.current.push(candleSeriesRef.current.createPriceLine({
          price: Number(o.limitPx),
          color: o.side === "B" ? "#26A69Acc" : "#F05350cc",
          lineWidth: 1, lineStyle: LineStyle.Dotted,
          axisLabelVisible: true, title: `Limit ${Number(o.sz)}`,
        }));
      }

      // TP/SL lines
      for (const o of symbolOrders.filter((o: any) => o.isPositionTpsl)) {
        if (!candleSeriesRef.current) break;
        const isTp = o.orderType?.startsWith("Take Profit");
        priceLineRefs.current.push(candleSeriesRef.current.createPriceLine({
          price: Number(o.triggerPx),
          color: isTp ? "#26A69A" : "#ef4444",
          lineWidth: 1, lineStyle: LineStyle.Dashed,
          axisLabelVisible: true, title: isTp ? "TP" : "SL",
        }));
      }
    },
    [symbol],
  );

  // ── loadFull ──
  const loadFull = useCallback(async () => {
    if (!candleSeriesRef.current || !chartRef.current || !volumeSeriesRef.current) return;
    setLoading(true);
    try {
      const now = Date.now();
      const candles = await fetchCandles(
        symbol, selectedInterval,
        now - INTERVAL_MS[selectedInterval] * 500, now,
      );
      if (!candles?.length || !candleSeriesRef.current) return;

      lastCandlesRef.current = candles;
      const intervalSec = INTERVAL_MS[selectedInterval] / 1000;

      candleSeriesRef.current.setData(candles.map((c) => ({
        time: (c.t / 1000 + TZ_OFFSET) as Time,
        open: Number(c.o), high: Number(c.h),
        low: Number(c.l), close: Number(c.c),
      })));

      const priceStr = candles[0].c.toString();
      const decimals = priceStr.includes(".") ? priceStr.split(".")[1].length : 2;
      const precision = Math.max(decimals, 2);
      candleSeriesRef.current.applyOptions({
        priceFormat: { type: "price", precision, minMove: Number(`1e-${precision}`) },
      });

      volumeSeriesRef.current.setData(candles.map((c) => ({
        time: (c.t / 1000 + TZ_OFFSET) as Time,
        value: Number(c.v),
        color: Number(c.c) >= Number(c.o) ? "#26A69A44" : "#F0535044",
      })));

      drawOverlays(candles, intervalSec);
    } catch (e) {
      console.error("loadFull error", e);
    } finally {
      setLoading(false);
    }
  }, [symbol, selectedInterval, drawOverlays]);

  // โหลดเต็มตอนแรก + เปลี่ยน symbol/interval
  useEffect(() => { loadFull(); }, [loadFull]);

  // ── WebSocket candle — แทน setInterval refreshSilent ──
  useEffect(() => {
    const unsub = hlWS.onCandle(symbol, selectedInterval, (c) => {
      if (!candleSeriesRef.current || !volumeSeriesRef.current) return;

      const newCandle: Candle = { t: c.t, T: c.T, o: c.o, h: c.h, l: c.l, c: c.c, v: c.v };

      candleSeriesRef.current.update({
        time: (c.t / 1000 + TZ_OFFSET) as Time,
        open: Number(c.o), high: Number(c.h),
        low: Number(c.l), close: Number(c.c),
      });
      volumeSeriesRef.current.update({
        time: (c.t / 1000 + TZ_OFFSET) as Time,
        value: Number(c.v),
        color: Number(c.c) >= Number(c.o) ? "#26A69A44" : "#F0535044",
      });

      // อัพเดท lastCandlesRef
      const last = lastCandlesRef.current;
      if (last.length > 0 && last[last.length - 1].t === c.t) {
        last[last.length - 1] = newCandle; // อัพเดทแท่งเดิม
      } else if (!last.length || c.t > last[last.length - 1].t) {
        last.push(newCandle); // แท่งใหม่
      }

      drawOverlays(last, INTERVAL_MS[selectedIntervalRef.current] / 1000);
    });

    return () => { unsub(); };
  }, [symbol, selectedInterval, drawOverlays]);

  // Redraw overlays เมื่อ store เปลี่ยน
  useEffect(() => {
    if (!candleSeriesRef.current || lastCandlesRef.current.length === 0) return;
    drawOverlays(
      lastCandlesRef.current,
      INTERVAL_MS[selectedIntervalRef.current] / 1000,
    );
  }, [storeFills, storePositions, storeOrders, drawOverlays]);

  return (
    <div className="relative h-full w-full flex flex-col bg-white">
      {/* Interval selector */}
      <div className="absolute top-2 left-2 z-10 flex gap-1">
        {INTERVALS.map((iv) => (
          <button
            key={iv}
            onClick={() => setSelectedInterval(iv)}
            className={`px-2 py-0.5 text-[10px] font-mono font-semibold rounded transition-colors ${
              selectedInterval === iv
                ? "bg-gray-200 text-gray-800 border border-gray-300"
                : "text-gray-400 hover:text-gray-700 border border-transparent"
            }`}
          >
            {iv}
          </button>
        ))}
      </div>

      {loading && (
        <div className="absolute top-2 right-2 z-10 flex items-center gap-1">
          <div className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
          <span className="text-[10px] font-mono text-gray-400">โหลด...</span>
        </div>
      )}

      <div ref={containerRef} className="flex-1 w-full" />
    </div>
  );
}