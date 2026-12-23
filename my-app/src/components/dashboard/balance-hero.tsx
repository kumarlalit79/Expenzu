"use client";

import { useState } from "react";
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
    <section className="space-y-5 pb-3">
      <div>
        <p className="text-sm text-white/70">Available balance · {monthLabel}</p>
        <Amount
          paise={remainingPaise}
          className="mt-1 block text-4xl font-semibold text-white sm:text-[2.75rem]"
        />
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/60">
          After income, investments, money set aside for category budgets, and
          other spending not covered by a category cap.
        </p>
        <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-1 text-xs font-medium text-emerald-300">
          <TrendingUp className="size-3.5" />
          {changeLabel}
        </div>
      </div>

      <div className="relative z-10 grid grid-cols-2 gap-3">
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