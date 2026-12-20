import { GlassCard } from "@/components/ui/glass-card";
import { Amount } from "@/components/ui/amount";
import { ArrowDownLeft, ArrowUpRight, TrendingUp } from "lucide-react";
import { dashboardSummary } from "@/data/dummy";
import { monthLabel } from "@/data/dummy";

export function BalanceHero() {
  const available =
    dashboardSummary.incomePaise -
    dashboardSummary.expensesPaise -
    dashboardSummary.investmentsPaise;

  return (
    <section className="space-y-4">
      <div>
        <p className="text-sm text-white/70">Available balance · {monthLabel}</p>
        <Amount
          paise={available}
          className="mt-1 block text-4xl font-semibold text-white sm:text-[2.75rem]"
        />
        <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-1 text-xs font-medium text-emerald-300">
          <TrendingUp className="size-3.5" />
          {dashboardSummary.monthChangePercent}% vs last month
        </div>
      </div>

      <GlassCard variant="glass-strong" className="relative overflow-hidden p-5">
        <div className="absolute -right-8 -top-8 size-32 rounded-full bg-white/10 blur-2xl" />
        <div className="relative flex items-start justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-white/55">Expenzu</p>
            <p className="mt-6 font-mono text-lg tracking-[0.35em] text-white">
              •••• 5421
            </p>
            <p className="mt-2 text-sm text-white/70">Primary wallet</p>
          </div>
          <div className="rounded-xl bg-white/90 px-3 py-1.5 text-xs font-bold tracking-widest text-slate-900">
            INR
          </div>
        </div>
      </GlassCard>

      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          className="glass-panel flex items-center justify-center gap-2 rounded-2xl py-3.5 text-sm font-semibold text-white transition hover:bg-white/15"
        >
          <ArrowDownLeft className="size-4" />
          Add income
        </button>
        <button
          type="button"
          className="glass-panel flex items-center justify-center gap-2 rounded-2xl py-3.5 text-sm font-semibold text-white transition hover:bg-white/15"
        >
          <ArrowUpRight className="size-4" />
          Add expense
        </button>
      </div>
    </section>
  );
}