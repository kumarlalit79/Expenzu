"use client";

import { useEffect, useState } from "react";
import { AppHeader } from "@/components/layout/app-header";
import { ContentSheet } from "@/components/layout/content-sheet";
import { GlassCard } from "@/components/ui/glass-card";
import { CategoryDonut } from "@/components/charts/category-donut";
import { MonthlyBars } from "@/components/charts/monthly-bars";
import { api } from "@/lib/api-client";
import type { DashboardPayload } from "@/types/finance";

const reportTypes = [
  "Monthly income report",
  "Monthly expense report",
  "Category-wise spending",
  "Payment method report",
];

export default function ReportsPage() {
  const [data, setData] = useState<DashboardPayload | null>(null);

  useEffect(() => {
    void api<DashboardPayload>("/api/dashboard").then(setData);
  }, []);

  return (
    <>
      <AppHeader title="Reports" subtitle="Insights & export" light showBack backHref="/more" />
      <ContentSheet className="space-y-4">
        <GlassCard variant="surface" className="p-4">
          <p className="font-semibold text-slate-900">This month at a glance</p>
          <p className="mt-1 text-sm text-slate-600">{data?.monthLabel ?? "—"}</p>
        </GlassCard>

        <GlassCard variant="surface" className="p-4">
          <h2 className="mb-2 font-semibold text-slate-900">Category spending</h2>
          <CategoryDonut data={data?.categorySpending ?? []} />
        </GlassCard>

        <GlassCard variant="surface" className="p-4">
          <h2 className="mb-2 font-semibold text-slate-900">Six-month trend</h2>
          <MonthlyBars data={data?.monthlyComparison ?? []} />
        </GlassCard>

        <ul className="space-y-2 text-sm text-slate-600">
          {reportTypes.map((label) => (
            <li key={label} className="rounded-2xl border border-slate-200 bg-white px-4 py-3">
              {label} — CSV/PDF export in a later phase
            </li>
          ))}
        </ul>
      </ContentSheet>
    </>
  );
}