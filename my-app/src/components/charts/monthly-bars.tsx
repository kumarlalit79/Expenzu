"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export function MonthlyBars({
  data,
  tone = "dark",
}: {
  data: { month: string; income: number; expense: number }[];
  tone?: "dark" | "light";
}) {
  const grid = tone === "dark" ? "rgba(255,255,255,0.12)" : "#e2e8f0";
  const tick = tone === "dark" ? "rgba(255,255,255,0.65)" : "#64748b";
  const legendColor = tone === "dark" ? "rgba(255,255,255,0.75)" : "#475569";
  const tooltipStyle =
    tone === "dark"
      ? {
          background: "rgba(15,23,42,0.95)",
          border: "1px solid rgba(255,255,255,0.1)",
          borderRadius: 12,
          color: "#fff",
        }
      : undefined;
  const emptyClass = tone === "dark" ? "text-white/50" : "text-slate-500";

  if (!data.length) {
    return (
      <p className={`flex h-56 items-center justify-center text-sm ${emptyClass}`}>
        Not enough history for a comparison yet
      </p>
    );
  }

  return (
    <div className="h-56 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={grid} />
          <XAxis
            dataKey="month"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12, fill: tick }}
          />
          <YAxis hide />
          <Tooltip contentStyle={tooltipStyle} />
          <Legend wrapperStyle={{ fontSize: 12, color: legendColor }} />
          <Bar dataKey="income" name="Income (₹k)" fill="#2563eb" radius={[6, 6, 0, 0]} />
          <Bar dataKey="expense" name="Expense (₹k)" fill="#7c3aed" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}