"use client";

import { useEffect, useState } from "react";
import { AppHeader } from "@/components/layout/app-header";
import { ContentSheet } from "@/components/layout/content-sheet";
import {
  ExpenseBubbleSummary,
  ExpenseBubbles,
} from "@/components/analytics/expense-bubbles";
import { MonthlyBars } from "@/components/charts/monthly-bars";
import { GlassCard } from "@/components/ui/glass-card";
import { formatINR } from "@/lib/money";
import { api } from "@/lib/api-client";
import type { DashboardPayload } from "@/types/finance";
import {
  SkeletonAnalyticsCards,
  SkeletonExpenseBubbles,
} from "@/components/ui/skeleton";

const card = "p-4 text-white";

export default function AnalyticsPage() {
  const [data, setData] = useState<DashboardPayload | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    void api<DashboardPayload>("/api/dashboard")
      .then(setData)
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <AppHeader title="Analytics" subtitle="Needs, wants & trends" light />
      {loading ? (
        <SkeletonExpenseBubbles />
      ) : (
        <ExpenseBubbles items={data?.bubbleCategories ?? []} />
      )}
      <ContentSheet className="space-y-5">
        {loading ? (
          <SkeletonAnalyticsCards />
        ) : (
          <>
        <GlassCard variant="surface" className={card}>
          <h2 className="font-semibold">Expense bubbles</h2>
          <ExpenseBubbleSummary items={data?.bubbleCategories ?? []} />
        </GlassCard>

        <GlassCard variant="surface" className={card}>
          <h2 className="mb-3 font-semibold">Needs vs wants</h2>
          <div className="space-y-3">
            {(data?.needsWantsInvestments ?? []).map((row) => (
              <div key={row.key}>
                <div className="mb-1 flex items-center justify-between text-sm">
                  <span className="text-white/65">{row.label}</span>
                  <span className="font-medium text-white">
                    {row.value}% · {formatINR(row.amountPaise)}
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${row.value}%`, background: row.color }}
                  />
                </div>
              </div>
            ))}
            {!data?.needsWantsInvestments?.length ? (
              <p className="text-sm text-white/55">No classification data yet.</p>
            ) : null}
          </div>
        </GlassCard>

        <GlassCard variant="surface" className={card}>
          <h2 className="mb-3 font-semibold">Payment methods</h2>
          <ul className="space-y-2">
            {(data?.paymentMethodBreakdown ?? []).map((pm) => (
              <li
                key={pm.name}
                className="flex items-center justify-between rounded-xl bg-white/10 px-3 py-2 text-sm"
              >
                <span className="text-white/75">{pm.name}</span>
                <span className="font-semibold text-white">
                  {pm.percent}% · {formatINR(pm.amountPaise)}
                </span>
              </li>
            ))}
            {!data?.paymentMethodBreakdown?.length ? (
              <p className="text-sm text-white/55">No payment data yet.</p>
            ) : null}
          </ul>
        </GlassCard>

        <GlassCard variant="surface" className={card}>
          <h2 className="mb-2 font-semibold">Monthly comparison</h2>
          <MonthlyBars data={data?.monthlyComparison ?? []} tone="dark" />
        </GlassCard>
          </>
        )}
      </ContentSheet>
    </>
  );
}