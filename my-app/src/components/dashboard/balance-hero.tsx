"use client";

import { useState } from "react";
import { GlassCard } from "@/components/ui/glass-card";
import { Amount } from "@/components/ui/amount";
import {
  ArrowDownLeft,
  ArrowUpRight,
  LineChart,
  PiggyBank,
  TrendingUp,
} from "lucide-react";
import { AddTransactionSheet } from "@/components/transactions/add-transaction-sheet";

type Props = {
  monthLabel: string;
  remainingPaise: number;
  monthChangePercent: number;
  onRefresh?: () => void;
};

export function BalanceHero({
  monthLabel,
  remainingPaise,
  monthChangePercent,
  onRefresh,
}: Props) {
  const [sheet, setSheet] = useState<
    "INCOME" | "EXPENSE" | "INVESTMENT" | "SAVINGS" | null
  >(null);

  const sheetLockType =
    sheet === "INCOME" || sheet === "EXPENSE"
      ? sheet
      : sheet === "INVESTMENT" || sheet === "SAVINGS"
        ? "INVESTMENT"
        : undefined;
  const sheetInvestmentBucket =
    sheet === "SAVINGS"
      ? "SAVINGS"
      : sheet === "INVESTMENT"
        ? "INVESTMENT"
        : undefined;
  const changeLabel =
    monthChangePercent === 0
      ? "No change vs last month"
      : `${monthChangePercent > 0 ? "+" : ""}${monthChangePercent}% expense vs last month`;

  return (
    <section className="space-y-4">
      <div>
        <p className="text-sm text-white/70">Available balance · {monthLabel}</p>
        <Amount
          paise={remainingPaise}
          className="mt-1 block text-4xl font-semibold text-white sm:text-[2.75rem]"
        />
        <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-1 text-xs font-medium text-emerald-300">
          <TrendingUp className="size-3.5" />
          {changeLabel}
        </div>
      </div>

      <GlassCard variant="glass-strong" className="relative overflow-hidden p-5">
        <div className="absolute -right-8 -top-8 size-32 rounded-full bg-white/10 blur-2xl" />
        <div className="relative flex items-start justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-white/55">
              This month
            </p>
            <p className="mt-2 text-lg font-semibold text-white">{monthLabel}</p>
            <p className="mt-3 text-sm leading-relaxed text-white/75">
              Not a bank card — a quick snapshot of money left after income,
              spending, and investments this month.
            </p>
          </div>
          <div className="rounded-xl bg-white/90 px-3 py-1.5 text-xs font-bold tracking-widest text-slate-900">
            INR
          </div>
        </div>
      </GlassCard>

      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => setSheet("INCOME")}
          className="glass-panel flex items-center justify-center gap-2 rounded-2xl py-3.5 text-sm font-semibold text-white transition hover:bg-white/15"
        >
          <ArrowDownLeft className="size-4" />
          Add income
        </button>
        <button
          type="button"
          onClick={() => setSheet("EXPENSE")}
          className="glass-panel flex items-center justify-center gap-2 rounded-2xl py-3.5 text-sm font-semibold text-white transition hover:bg-white/15"
        >
          <ArrowUpRight className="size-4" />
          Add expense
        </button>
        <button
          type="button"
          onClick={() => setSheet("INVESTMENT")}
          className="glass-panel flex items-center justify-center gap-2 rounded-2xl py-3.5 text-sm font-semibold text-white transition hover:bg-white/15"
        >
          <LineChart className="size-4" />
          Add investment
        </button>
        <button
          type="button"
          onClick={() => setSheet("SAVINGS")}
          className="glass-panel flex items-center justify-center gap-2 rounded-2xl py-3.5 text-sm font-semibold text-white transition hover:bg-white/15"
        >
          <PiggyBank className="size-4" />
          Add savings
        </button>
      </div>

      <AddTransactionSheet
        open={sheet !== null}
        defaultType={sheetLockType ?? "EXPENSE"}
        lockType={sheetLockType}
        investmentBucket={sheetInvestmentBucket}
        onClose={() => setSheet(null)}
        onCreated={onRefresh}
      />
    </section>
  );
}