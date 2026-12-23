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
import {
  SkeletonBalanceHero,
  SkeletonDashboardBody,
} from "@/components/ui/skeleton";
import { ChevronRight } from "lucide-react";
import { api } from "@/lib/api-client";
import { formatINR } from "@/lib/money";
import type { DashboardPayload } from "@/types/finance";
import type { TransactionView } from "@/types/transaction";
import { AddTransactionSheet } from "@/components/transactions/add-transaction-sheet";
import { confirmAndDeleteTransaction } from "@/lib/delete-transaction";

const card = "p-4 text-white";

export default function DashboardPage() {
  const [data, setData] = useState<DashboardPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [editTx, setEditTx] = useState<TransactionView | null>(null);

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

  async function handleDelete(tx: TransactionView) {
    const ok = await confirmAndDeleteTransaction(tx);
    if (ok) await load();
  }

  return (
    <>
      <AppHeader
        title="Dashboard"
        subtitle={data?.monthLabel ?? (loading ? "…" : undefined)}
        showGreeting
        light
      />
      {loading && !data ? (
        <SkeletonBalanceHero />
      ) : summary ? (
        <BalanceHero
          monthLabel={data!.monthLabel}
          remainingPaise={summary.remainingPaise}
          monthChangePercent={summary.monthChangePercent}
          onRefresh={load}
        />
      ) : (
        <p className="text-white/70">No data</p>
      )}

      <ContentSheet className="space-y-6">
        {loading && !data ? (
          <SkeletonDashboardBody />
        ) : null}

        {summary ? (
          <StatGrid
            incomePaise={summary.incomePaise}
            expensesPaise={summary.expensesPaise}
            investmentsPaise={summary.investmentsPaise}
            savingsPaise={summary.savingsPaise}
          />
        ) : null}

        {summary ? (
        <div className="grid gap-4 lg:grid-cols-2">
          <GlassCard variant="surface" className={card}>
            <div className="mb-3 flex items-center justify-between">
              <h2 className="font-semibold">Expense breakdown</h2>
              <Link href="/analytics" className="text-xs font-medium text-sky-300">
                See all
              </Link>
            </div>
            <CategoryDonut data={data?.categorySpending ?? []} tone="dark" />
            <ul className="mt-2 space-y-2">
              {(data?.categorySpending ?? []).slice(0, 4).map((cat) => (
                <li key={cat.name} className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2 text-white/65">
                    <span
                      className="size-2.5 rounded-full"
                      style={{ background: cat.color }}
                    />
                    {cat.name}
                  </span>
                  <span className="font-medium text-white">
                    {formatINR(cat.amountPaise)}
                  </span>
                </li>
              ))}
            </ul>
          </GlassCard>

          <GlassCard variant="surface" className={card}>
            <h2 className="font-semibold">Recent spending</h2>
            <SpendingTrendChart data={data?.spendingTrend ?? []} tone="dark" />
          </GlassCard>
        </div>
        ) : null}

        {!loading || summary ? (
        <p className="text-center text-xs text-white/45">
          Bills, EMI, and debt tracking arrive in the next phase.
        </p>
        ) : null}

        {summary ? (
        <div>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-white">Recent transactions</h2>
            <Link
              href="/transactions"
              className="inline-flex items-center gap-0.5 text-sm font-medium text-sky-300"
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
                  onDark
                  onEdit={() => setEditTx(tx)}
                  onDelete={() => void handleDelete(tx)}
                />
              </li>
            ))}
            {!data?.recentTransactions?.length ? (
              <li className="text-sm text-white/50">No transactions yet.</li>
            ) : null}
          </ul>
        </div>
        ) : null}
      </ContentSheet>
      <AddTransactionSheet
        open={editTx !== null}
        editTransaction={editTx}
        lockType={
          editTx?.type === "INCOME" ||
          editTx?.type === "EXPENSE" ||
          editTx?.type === "INVESTMENT"
            ? editTx.type
            : undefined
        }
        onClose={() => setEditTx(null)}
        onCreated={load}
      />
    </>
  );
}