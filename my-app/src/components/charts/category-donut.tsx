"use client";

import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { categorySpending } from "@/data/dummy";

export function CategoryDonut() {
  const data = categorySpending.map((c) => ({
    name: c.name,
    value: c.amountPaise / 100,
    color: c.color,
  }));

  return (
    <div className="h-52 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            innerRadius={58}
            outerRadius={82}
            paddingAngle={2}
            stroke="none"
          >
            {data.map((entry) => (
              <Cell key={entry.name} fill={entry.color} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}