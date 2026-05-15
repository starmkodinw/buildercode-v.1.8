"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

interface Candle {
  t: number; // open time (timestamp ms)
  T: number; // close time
  o: string; // open
  h: string; // high
  l: string; // low
  c: string; // close
  v: string; // volume
  n?: number;
}

interface HistoricalPriceChartProps {
  candles: Candle[];
  title: string;
  color?: string;
}

export default function HistoricalPriceChart({
  candles,
  title,
  color = "#3b82f6",
}: HistoricalPriceChartProps) {
  if (!candles || candles.length === 0) {
    return (
      <div className="h-80 flex items-center justify-center text-white/40 text-sm border border-white/10 rounded-xl">
        NO DATA
      </div>
    );
  }

  // แปลงข้อมูลให้เหมาะกับ Recharts
  const chartData = candles
    .map((candle) => ({
      time: new Date(candle.t).toLocaleDateString("th-TH", {
        month: "short",
        day: "numeric",
      }),
      price: Number(candle.c), // ใช้ราคาปิด (Close)
      high: Number(candle.h),
      low: Number(candle.l),
      volume: Number(candle.v),
      fullDate: new Date(candle.t).toLocaleString("th-TH", {
        hour: "2-digit",
        minute: "2-digit",
        day: "numeric",
        month: "short",
      }),
    }))
    // .reverse(); // เรียงจากเก่า → ใหม่ (ซ้าย → ขวา)

  return (
    <div className="w-full">
      <h3 className="text-sm font-semibold text-white mb-4">{title}</h3>

      <div className="h-80 w-full bg-[#0a0f1c] rounded-2xl border border-white/10 p-4">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={chartData}
            margin={{ top: 10, right: 20, left: 10, bottom: 20 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />

            <XAxis
              dataKey="time"
              stroke="#ffffff40"
              fontSize={11}
              tickLine={false}
            />

            <YAxis
              stroke="#ffffff40"
              fontSize={11}
              tickLine={false}
              domain={["auto", "auto"]}
              tickFormatter={(value) => `$${value.toFixed(2)}`}
            />

            <Tooltip
              contentStyle={{
                backgroundColor: "#1a2133",
                border: "1px solid #ffffff20",
                borderRadius: "8px",
                color: "#fff",
              }}
              labelStyle={{ color: "#94a3b8" }}
              formatter={(value: any, name: any) => {
                if (typeof value !== "number")
                  return [value, name || "ราคาปิด"];
                return [`$${value.toFixed(4)}`, "ราคาปิด"];
              }}
              labelFormatter={(label) => `วันที่: ${label}`}
            />

            <Line
              type="monotone"
              dataKey="price"
              stroke={color}
              strokeWidth={2.5}
              dot={{ fill: color, r: 3 }}
              activeDot={{ r: 5, fill: "#fff", stroke: color, strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* <p className="text-[10px] text-white/40 mt-2 text-center">
        ราคาปิด (Close) • ข้อมูลจาก Hyperliquid
      </p> */}
    </div>
  );
}
