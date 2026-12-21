"use client";

import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

type Slice = { name: string; amountPaise: number; color: string };

export function CategoryDonut({
  data,
  tone = "dark",
}: {
  data: Slice[];
  tone?: "dark" | "light";
}) {
  const chart = data.map((c) => ({
    name: c.name,
    value: c.amountPaise / 100,
    color: c.color,
  }));

  const emptyClass =
    tone === "dark" ? "text-white/50" : "text-slate-500";

  if (!chart.length) {
    return (
      <p className={`flex h-52 items-center justify-center text-sm ${emptyClass}`}>
        No expenses this month yet
      </p>
    );
  }

  return (
    <div className="h-52 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={chart}
            dataKey="value"
            nameKey="name"
            innerRadius={58}
            outerRadius={82}
            paddingAngle={2}
            stroke="none"
          >
            {chart.map((entry) => (
              <Cell key={entry.name} fill={entry.color} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}