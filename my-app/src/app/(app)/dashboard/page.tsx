"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { AppHeader } from "@/components/layout/app-header";
import { ContentSheet } from "@/components/layout/content-sheet";
import { BalanceHero } from "@/components/dashboard/balance-hero";
import { StatGrid } from "@/components/dashboard/stat-grid";
import { TransactionRow } from "@/components/transactions/transaction-row";
import { CategoryDonut } from "@/components/charts/category-donut";
import { SpendingTrendChart } from "@/components/charts/spending-trend-chart";
import { GlassCard } from "@/components/ui/glass-card";
import { ChevronRight } from "lucide-react";
import { api } from "@/lib/api-client";
import { formatINR } from "@/lib/money";
import type { DashboardPayload } from "@/types/finance";

export default function DashboardPage() {
  const [data, setData] = useState<DashboardPayload | null>(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api<DashboardPayload>("/api/dashboard");
      setData(res);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const summary = data?.summary;

  return (
    <>
      <AppHeader
        title="Dashboard"
        subtitle={data?.monthLabel ?? "Loading…"}
        light
      />
      {summary ? (
        <BalanceHero
          monthLabel={data!.monthLabel}
          remainingPaise={summary.remainingPaise}
          monthChangePercent={summary.monthChangePercent}
          onRefresh={load}
        />
      ) : (
        <p className="text-white/70">{loading ? "Loading…" : "No data"}</p>
      )}

      <ContentSheet className="space-y-6">
        {summary ? (
          <StatGrid
            incomePaise={summary.incomePaise}
            expensesPaise={summary.expensesPaise}
            investmentsPaise={summary.investmentsPaise}
            savingsPaise={summary.savingsPaise}
          />
        ) : null}

        <div className="grid gap-4 lg:grid-cols-2">
          <GlassCard variant="surface" className="p-4">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="font-semibold text-slate-900">Expense breakdown</h2>
              <Link href="/analytics" className="text-xs font-medium text-blue-600">
                See all
              </Link>
            </div>
            <CategoryDonut data={data?.categorySpending ?? []} />
            <ul className="mt-2 space-y-2">
              {(data?.categorySpending ?? []).slice(0, 4).map((cat) => (
                <li key={cat.name} className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2 text-slate-600">
                    <span
                      className="size-2.5 rounded-full"
                      style={{ background: cat.color }}
                    />
                    {cat.name}
                  </span>
                  <span className="font-medium text-slate-900">
                    {formatINR(cat.amountPaise)}
                  </span>
                </li>
              ))}
            </ul>
          </GlassCard>

          <GlassCard variant="surface" className="p-4">
            <h2 className="font-semibold text-slate-900">Recent spending</h2>
            <SpendingTrendChart data={data?.spendingTrend ?? []} />
          </GlassCard>
        </div>

        <p className="text-center text-xs text-slate-500">
          Bills, EMI, and debt tracking arrive in the next phase.
        </p>

        <div>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-slate-900">Recent transactions</h2>
            <Link
              href="/transactions"
              className="inline-flex items-center gap-0.5 text-sm font-medium text-blue-600"
            >
              History
              <ChevronRight className="size-4" />
            </Link>
          </div>
          <ul className="space-y-2.5">
            {(data?.recentTransactions ?? []).map((tx) => (
              <li key={tx.id}>
                <TransactionRow
                  title={tx.title}
                  category={tx.category}
                  date={tx.date}
                  amountPaise={tx.amountPaise}
                  type={tx.type as "INCOME" | "EXPENSE" | "INVESTMENT"}
                  paymentMethod={tx.paymentMethod}
                />
              </li>
            ))}
            {!data?.recentTransactions?.length ? (
              <li className="text-sm text-slate-500">No transactions yet.</li>
            ) : null}
          </ul>
        </div>
      </ContentSheet>
    </>
  );
}