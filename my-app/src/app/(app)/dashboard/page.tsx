import Link from "next/link";
import { AppHeader } from "@/components/layout/app-header";
import { ContentSheet } from "@/components/layout/content-sheet";
import { BalanceHero } from "@/components/dashboard/balance-hero";
import { StatGrid } from "@/components/dashboard/stat-grid";
import { TransactionRow } from "@/components/transactions/transaction-row";
import { CategoryDonut } from "@/components/charts/category-donut";
import { SpendingTrendChart } from "@/components/charts/spending-trend-chart";
import { GlassCard } from "@/components/ui/glass-card";
import { Amount } from "@/components/ui/amount";
import {
  categorySpending,
  dashboardSummary,
  recentTransactions,
  bills,
  emis,
} from "@/data/dummy";
import { formatINR } from "@/lib/money";
import { ChevronRight } from "lucide-react";

export default function DashboardPage() {
  const upcomingBills = bills.filter((b) => b.status !== "PAID").length;
  const nextEmi = emis[0];

  return (
    <>
      <AppHeader title="Dashboard" subtitle="December overview" light />
      <BalanceHero />

      <ContentSheet className="space-y-6">
        <StatGrid />

        <div className="grid gap-4 lg:grid-cols-2">
          <GlassCard variant="surface" className="p-4">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="font-semibold text-slate-900">Expense breakdown</h2>
              <Link href="/analytics" className="text-xs font-medium text-blue-600">
                See all
              </Link>
            </div>
            <CategoryDonut />
            <ul className="mt-2 space-y-2">
              {categorySpending.slice(0, 4).map((cat) => (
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
            <h2 className="font-semibold text-slate-900">Weekly spending</h2>
            <SpendingTrendChart />
          </GlassCard>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <GlassCard variant="surface" className="p-4">
            <p className="text-xs text-slate-500">Outstanding debt</p>
            <Amount
              paise={dashboardSummary.debtOutstandingPaise}
              className="mt-1 block text-lg font-semibold"
            />
          </GlassCard>
          <GlassCard variant="surface" className="p-4">
            <p className="text-xs text-slate-500">Upcoming bills</p>
            <p className="mt-1 text-lg font-semibold text-slate-900">{upcomingBills}</p>
          </GlassCard>
          <GlassCard variant="surface" className="p-4">
            <p className="text-xs text-slate-500">Next EMI</p>
            <p className="mt-1 text-sm font-semibold text-slate-900">{nextEmi.name}</p>
            <p className="text-xs text-slate-500">{formatINR(nextEmi.monthlyEmiPaise)}</p>
          </GlassCard>
        </div>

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
            {recentTransactions.map((tx) => (
              <li key={tx.id}>
                <TransactionRow
                  title={tx.title}
                  category={tx.category}
                  date={tx.date}
                  amountPaise={tx.amountPaise}
                  type={tx.type}
                  paymentMethod={tx.paymentMethod}
                />
              </li>
            ))}
          </ul>
        </div>
      </ContentSheet>
    </>
  );
}