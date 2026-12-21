"use client";

import { useEffect, useState } from "react";
import { AppHeader } from "@/components/layout/app-header";
import { ContentSheet } from "@/components/layout/content-sheet";
import { GlassCard } from "@/components/ui/glass-card";
import { Amount } from "@/components/ui/amount";
import { formatINR } from "@/lib/money";
import { api } from "@/lib/api-client";
import type { BudgetPayload } from "@/types/finance";

export default function BudgetPage() {
  const [budget, setBudget] = useState<BudgetPayload | null>(null);
  const [salaryInput, setSalaryInput] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    void api<BudgetPayload>("/api/budget").then((b) => {
      setBudget(b);
      setSalaryInput((b.salaryPaise / 100).toString());
    });
  }, []);

  async function saveSalary() {
    const rupees = Number(salaryInput);
    if (!Number.isFinite(rupees) || rupees < 0) return;
    setSaving(true);
    const now = new Date();
    try {
      await api("/api/budget", {
        method: "PUT",
        json: {
          year: now.getFullYear(),
          month: now.getMonth() + 1,
          plannedIncome: Math.round(rupees * 100),
          allocations: budget?.allocations.map((a) => ({
            key: a.key,
            amount: a.targetPaise,
          })) ?? [],
        },
      });
      const next = await api<BudgetPayload>("/api/budget");
      setBudget(next);
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <AppHeader title="Budget" subtitle="Monthly salary & allocation" light />
      <ContentSheet className="space-y-4">
        <GlassCard variant="surface" className="p-5">
          <p className="text-sm text-slate-500">Monthly salary target (₹)</p>
          <div className="mt-2 flex gap-2">
            <input
              value={salaryInput}
              onChange={(e) => setSalaryInput(e.target.value)}
              className="flex-1 rounded-2xl border border-slate-200 px-4 py-3"
              inputMode="decimal"
            />
            <button
              type="button"
              onClick={() => void saveSalary()}
              disabled={saving}
              className="rounded-2xl bg-slate-900 px-4 text-sm font-semibold text-white"
            >
              Save
            </button>
          </div>
          {budget ? (
            <Amount
              paise={budget.salaryPaise}
              className="mt-3 block text-lg font-semibold text-slate-700"
            />
          ) : null}
        </GlassCard>

        {(budget?.allocations ?? []).map((slot) => {
          const pct = slot.targetPaise
            ? Math.min(100, Math.round((slot.spentPaise / slot.targetPaise) * 100))
            : 0;
          const exceeded = slot.spentPaise > slot.targetPaise && slot.targetPaise > 0;
          return (
            <GlassCard key={slot.key} variant="surface" className="p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-semibold text-slate-900">{slot.label}</p>
                  <p className="text-xs text-slate-500">
                    {formatINR(slot.spentPaise)} of {formatINR(slot.targetPaise)}
                  </p>
                </div>
                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                    exceeded
                      ? "bg-red-100 text-red-700"
                      : "bg-emerald-50 text-emerald-700"
                  }`}
                >
                  {exceeded ? "Over" : slot.targetPaise ? `${pct}%` : "—"}
                </span>
              </div>
              <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full transition-all"
                  style={{
                    width: `${Math.min(100, pct)}%`,
                    background: exceeded ? "#ef4444" : slot.color,
                  }}
                />
              </div>
            </GlassCard>
          );
        })}
        {!budget?.allocations?.length ? (
          <p className="text-sm text-slate-500">Set salary to start tracking allocations.</p>
        ) : null}
      </ContentSheet>
    </>
  );
}