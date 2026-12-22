"use client";

import { useEffect, useState } from "react";
import { AppHeader } from "@/components/layout/app-header";
import { ContentSheet } from "@/components/layout/content-sheet";
import { GlassCard } from "@/components/ui/glass-card";
import { CategoryDonut } from "@/components/charts/category-donut";
import { MonthlyBars } from "@/components/charts/monthly-bars";
import { api } from "@/lib/api-client";
import type { DashboardPayload } from "@/types/finance";
import { SkeletonChart, Skeleton } from "@/components/ui/skeleton";

const card = "p-4 text-white";

const reportTypes = [
  "Monthly income report",
  "Monthly expense report",
  "Category-wise spending",
  "Payment method report",
];

export default function ReportsPage() {
  const [data, setData] = useState<DashboardPayload | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    void api<DashboardPayload>("/api/dashboard")
      .then(setData)
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <AppHeader title="Reports" subtitle="Insights & export" light showBack backHref="/more" />
      <ContentSheet className="space-y-4">
        {loading ? (
          <div className="space-y-4" aria-hidden>
            <Skeleton className="h-20 w-full rounded-3xl" />
            <SkeletonChart className="h-52" />
            <SkeletonChart className="h-52" />
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-12 w-full rounded-2xl" />
            ))}
          </div>
        ) : (
          <>
        <GlassCard variant="surface" className={card}>
          <p className="font-semibold">This month at a glance</p>
          <p className="mt-1 text-sm text-white/70">{data?.monthLabel ?? "—"}</p>
        </GlassCard>

        <GlassCard variant="surface" className={card}>
          <h2 className="mb-2 font-semibold">Category spending</h2>
          <CategoryDonut data={data?.categorySpending ?? []} tone="dark" />
        </GlassCard>

        <GlassCard variant="surface" className={card}>
          <h2 className="mb-2 font-semibold">Six-month trend</h2>
          <MonthlyBars data={data?.monthlyComparison ?? []} tone="dark" />
        </GlassCard>

        <ul className="space-y-2 text-sm">
          {reportTypes.map((label) => (
            <li
              key={label}
              className="rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-white/75"
            >
              {label} — CSV/PDF export in a later phase
            </li>
          ))}
        </ul>
          </>
        )}
      </ContentSheet>
    </>
  );
}