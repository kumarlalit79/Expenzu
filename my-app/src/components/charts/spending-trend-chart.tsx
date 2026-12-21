"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export function SpendingTrendChart({
  data,
  tone = "dark",
}: {
  data: { day: string; amount: number }[];
  tone?: "dark" | "light";
}) {
  const grid = tone === "dark" ? "rgba(255,255,255,0.12)" : "#e2e8f0";
  const tick = tone === "dark" ? "rgba(255,255,255,0.65)" : "#64748b";
  const emptyClass = tone === "dark" ? "text-white/50" : "text-slate-500";

  if (!data.length) {
    return (
      <p className={`flex h-48 items-center justify-center text-sm ${emptyClass}`}>
        No recent spending data
      </p>
    );
  }

  return (
    <div className="h-48 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="spendFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity={0.4} />
              <stop offset="100%" stopColor="#38bdf8" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={grid} />
          <XAxis
            dataKey="day"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12, fill: tick }}
          />
          <YAxis hide />
          <Tooltip
            contentStyle={
              tone === "dark"
                ? {
                    background: "rgba(15,23,42,0.95)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: 12,
                    color: "#fff",
                  }
                : undefined
            }
          />
          <Area
            type="monotone"
            dataKey="amount"
            stroke="#38bdf8"
            strokeWidth={2}
            fill="url(#spendFill)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}