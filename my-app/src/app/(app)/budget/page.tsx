"use client";

import { useEffect, useState } from "react";
import { AppHeader } from "@/components/layout/app-header";
import { ContentSheet } from "@/components/layout/content-sheet";
import { GlassCard } from "@/components/ui/glass-card";
import { formatINR } from "@/lib/money";
import { api } from "@/lib/api-client";
import type { BudgetPayload } from "@/types/finance";

export default function BudgetPage() {
  const [budget, setBudget] = useState<BudgetPayload | null>(null);
  const [salaryInput, setSalaryInput] = useState("");
  const [targets, setTargets] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);

  const load = async () => {
    const b = await api<BudgetPayload>("/api/budget");
    setBudget(b);
    setSalaryInput(b.salaryPaise ? String(b.salaryPaise / 100) : "");
    const t: Record<string, string> = {};
    for (const a of b.allocations) {
      t[a.key] = a.targetPaise ? String(a.targetPaise / 100) : "";
    }
    setTargets(t);
  };

  useEffect(() => {
    void load();
  }, []);

  async function saveAll(template?: "50-30-20") {
    const salaryRupees = Number(salaryInput);
    if (!Number.isFinite(salaryRupees) || salaryRupees < 0) return;
    const salaryPaise = Math.round(salaryRupees * 100);
    setSaving(true);
    const now = new Date();
    try {
      let allocations =
        budget?.allocations.map((a) => ({
          key: a.key,
          amount: Math.round(Number(targets[a.key] || 0) * 100),
        })) ?? [];

      if (template === "50-30-20" && salaryPaise > 0) {
        const split: Record<string, number> = {
          NEED: 0.5,
          WANT: 0.3,
          INVESTMENT: 0.1,
          SAVINGS: 0.1,
        };
        allocations = allocations.map((a) => ({
          key: a.key,
          amount: Math.round(salaryPaise * (split[a.key] ?? 0)),
        }));
        const nextTargets: Record<string, string> = {};
        for (const a of allocations) {
          nextTargets[a.key] = String(a.amount / 100);
        }
        setTargets(nextTargets);
      }

      await api("/api/budget", {
        method: "PUT",
        json: {
          year: now.getFullYear(),
          month: now.getMonth() + 1,
          plannedIncome: salaryPaise,
          allocations,
        },
      });
      await load();
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <AppHeader
        title="Budget"
        subtitle="Plan your month, then track reality"
        light
      />
      <ContentSheet className="space-y-4">
        <GlassCard variant="surface" className="border-sky-100 bg-sky-50/80 p-4 text-sm text-slate-700">
          <p className="font-semibold text-slate-900">Simple example</p>
          <p className="mt-2 leading-relaxed">
            You earn <strong>₹70,000</strong> in December. You decide:{" "}
            <strong>₹35,000</strong> for needs (rent, food),{" "}
            <strong>₹21,000</strong> for wants, <strong>₹7,000</strong> to invest,{" "}
            <strong>₹7,000</strong> to savings. When you add expenses and tag{" "}
            <em>Need</em> or <em>Want</em>, this page shows how much you have used
            vs your plan. Investments and savings you record separately count in
            their rows.
          </p>
        </GlassCard>

        <GlassCard variant="surface" className="p-5">
          <p className="text-sm font-medium text-slate-800">
            Step 1 · Expected income this month (₹)
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Usually your salary — use Income → Add income for what you actually received.
          </p>
          <div className="mt-3 flex gap-2">
            <input
              value={salaryInput}
              onChange={(e) => setSalaryInput(e.target.value)}
              className="flex-1 rounded-2xl border border-slate-200/80 bg-white/90 px-4 py-3"
              inputMode="decimal"
              placeholder="70000"
            />
            <button
              type="button"
              onClick={() => void saveAll("50-30-20")}
              disabled={saving}
              className="shrink-0 rounded-2xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700"
            >
              50/30/20
            </button>
          </div>
        </GlassCard>

        <p className="text-sm font-medium text-slate-800">
          Step 2 · Monthly caps per bucket (₹)
        </p>

        {(budget?.allocations ?? []).map((slot) => {
          const targetPaise = Math.round(Number(targets[slot.key] || 0) * 100);
          const pct = targetPaise
            ? Math.min(100, Math.round((slot.spentPaise / targetPaise) * 100))
            : 0;
          const exceeded = slot.spentPaise > targetPaise && targetPaise > 0;
          const noTarget = targetPaise === 0;
          return (
            <GlassCard key={slot.key} variant="surface" className="p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-slate-900">{slot.label}</p>
                  <p className="text-xs text-slate-500">
                    Spent {formatINR(slot.spentPaise)}
                    {targetPaise
                      ? ` · cap ${formatINR(targetPaise)}`
                      : " · set a cap below"}
                  </p>
                  <input
                    value={targets[slot.key] ?? ""}
                    onChange={(e) =>
                      setTargets((t) => ({ ...t, [slot.key]: e.target.value }))
                    }
                    className="mt-2 w-full rounded-xl border border-slate-200/80 bg-white/90 px-3 py-2 text-sm"
                    inputMode="decimal"
                    placeholder="Monthly limit ₹"
                  />
                </div>
                <span
                  className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${
                    exceeded
                      ? "bg-red-100 text-red-700"
                      : noTarget
                        ? "bg-slate-100 text-slate-500"
                        : "bg-emerald-50 text-emerald-700"
                  }`}
                >
                  {exceeded ? "Over" : noTarget ? "Set cap" : `${pct}%`}
                </span>
              </div>
              {!noTarget ? (
                <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-slate-200/80">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{
                      width: `${Math.min(100, pct)}%`,
                      background: exceeded ? "#ef4444" : slot.color,
                    }}
                  />
                </div>
              ) : null}
            </GlassCard>
          );
        })}

        <button
          type="button"
          onClick={() => void saveAll()}
          disabled={saving}
          className="w-full rounded-2xl bg-slate-900 py-3.5 text-sm font-semibold text-white"
        >
          {saving ? "Saving…" : "Save budget plan"}
        </button>

        <GlassCard variant="surface" className="p-4 text-sm text-slate-600">
          <p className="font-medium text-slate-900">Where to record savings?</p>
          <p className="mt-2 leading-relaxed">
            Use <strong>Add investment</strong> on Transactions and choose{" "}
            <strong>Savings</strong> (not stocks/MF) when moving money to a savings
            pot. Full savings <em>goals</em> are coming in the next phase.
          </p>
        </GlassCard>
      </ContentSheet>
    </>
  );
}