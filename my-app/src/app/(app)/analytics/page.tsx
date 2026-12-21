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

export default function AnalyticsPage() {
  const [data, setData] = useState<DashboardPayload | null>(null);

  useEffect(() => {
    void api<DashboardPayload>("/api/dashboard").then(setData);
  }, []);

  return (
    <>
      <AppHeader title="Analytics" subtitle="Needs, wants & trends" light />
      <ExpenseBubbles items={data?.bubbleCategories ?? []} />
      <ContentSheet className="space-y-5">
        <GlassCard variant="surface" className="p-4">
          <h2 className="font-semibold text-slate-900">Expense bubbles</h2>
          <ExpenseBubbleSummary items={data?.bubbleCategories ?? []} />
        </GlassCard>

        <GlassCard variant="surface" className="p-4">
          <h2 className="mb-3 font-semibold text-slate-900">Needs vs wants</h2>
          <div className="space-y-3">
            {(data?.needsWantsInvestments ?? []).map((row) => (
              <div key={row.key}>
                <div className="mb-1 flex items-center justify-between text-sm">
                  <span className="text-slate-600">{row.label}</span>
                  <span className="font-medium text-slate-900">
                    {row.value}% · {formatINR(row.amountPaise)}
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${row.value}%`, background: row.color }}
                  />
                </div>
              </div>
            ))}
            {!data?.needsWantsInvestments?.length ? (
              <p className="text-sm text-slate-500">No classification data yet.</p>
            ) : null}
          </div>
        </GlassCard>

        <GlassCard variant="surface" className="p-4">
          <h2 className="mb-3 font-semibold text-slate-900">Payment methods</h2>
          <ul className="space-y-2">
            {(data?.paymentMethodBreakdown ?? []).map((pm) => (
              <li
                key={pm.name}
                className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2 text-sm"
              >
                <span className="text-slate-700">{pm.name}</span>
                <span className="font-semibold text-slate-900">
                  {pm.percent}% · {formatINR(pm.amountPaise)}
                </span>
              </li>
            ))}
          </ul>
        </GlassCard>

        <GlassCard variant="surface" className="p-4">
          <h2 className="mb-2 font-semibold text-slate-900">Monthly comparison</h2>
          <MonthlyBars data={data?.monthlyComparison ?? []} />
        </GlassCard>
      </ContentSheet>
    </>
  );
}