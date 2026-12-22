"use client";

import { useEffect, useState } from "react";
import { AppHeader } from "@/components/layout/app-header";
import { ContentSheet } from "@/components/layout/content-sheet";
import { GlassCard } from "@/components/ui/glass-card";
import { lightField, lightFieldSm } from "@/components/ui/field-classes";
import { formatINR } from "@/lib/money";
import { api } from "@/lib/api-client";
import type { BudgetPayload } from "@/types/finance";
import { SkeletonBudgetPage } from "@/components/ui/skeleton";

const card = "p-4 text-white";

export default function BudgetPage() {
  const [budget, setBudget] = useState<BudgetPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [salaryInput, setSalaryInput] = useState("");
  const [targets, setTargets] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
    const b = await api<BudgetPayload>("/api/budget");
    setBudget(b);
    setSalaryInput(b.salaryPaise ? String(b.salaryPaise / 100) : "");
    const t: Record<string, string> = {};
    for (const a of b.allocations) {
      t[a.key] = a.targetPaise ? String(a.targetPaise / 100) : "";
    }
    setTargets(t);
    } finally {
      setLoading(false);
    }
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
        {loading && !budget ? <SkeletonBudgetPage /> : null}
        {budget ? (
          <>
        <GlassCard
          variant="surface"
          className={`${card} border-sky-400/25 bg-sky-500/10 text-sm text-white/80`}
        >
          <p className="font-semibold text-white">Simple example</p>
          <p className="mt-2 leading-relaxed">
            You earn <strong className="text-white">₹70,000</strong> in December. You
            decide: <strong className="text-white">₹35,000</strong> for needs (rent,
            food), <strong className="text-white">₹21,000</strong> for wants,{" "}
            <strong className="text-white">₹7,000</strong> to invest,{" "}
            <strong className="text-white">₹7,000</strong> to savings. When you add
            expenses and tag <em className="text-sky-200">Need</em> or{" "}
            <em className="text-sky-200">Want</em>, this page shows how much you have
            used vs your plan. Investments and savings you record separately count in
            their rows.
          </p>
        </GlassCard>

        <GlassCard variant="surface" className={`${card} p-5`}>
          <p className="text-sm font-medium text-white">
            Step 1 · Expected income this month (₹)
          </p>
          <p className="mt-1 text-xs text-white/60">
            Usually your salary — use Income → Add income for what you actually received.
          </p>
          <div className="mt-3 flex gap-2">
            <input
              value={salaryInput}
              onChange={(e) => setSalaryInput(e.target.value)}
              className={lightField("flex-1")}
              inputMode="decimal"
              placeholder="70000"
            />
            <button
              type="button"
              onClick={() => void saveAll("50-30-20")}
              disabled={saving}
              className="shrink-0 rounded-2xl border border-white/20 bg-white/10 px-3 text-xs font-semibold text-white transition hover:bg-white/15 disabled:opacity-60"
            >
              50/30/20
            </button>
          </div>
        </GlassCard>

        <p className="text-sm font-medium text-white/85">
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
            <GlassCard key={slot.key} variant="surface" className={card}>
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-white">{slot.label}</p>
                  <p className="text-xs text-white/60">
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
                    className={lightFieldSm("mt-2")}
                    inputMode="decimal"
                    placeholder="Monthly limit ₹"
                  />
                </div>
                <span
                  className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${
                    exceeded
                      ? "bg-red-500/20 text-red-300"
                      : noTarget
                        ? "bg-white/10 text-white/55"
                        : "bg-emerald-500/20 text-emerald-300"
                  }`}
                >
                  {exceeded ? "Over" : noTarget ? "Set cap" : `${pct}%`}
                </span>
              </div>
              {!noTarget ? (
                <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-white/10">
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
          className="w-full rounded-2xl bg-white py-3.5 text-sm font-semibold text-slate-900 disabled:opacity-60"
        >
          {saving ? "Saving…" : "Save budget plan"}
        </button>

        <GlassCard variant="surface" className={`${card} text-sm text-white/75`}>
          <p className="font-medium text-white">Where to record savings?</p>
          <p className="mt-2 leading-relaxed">
            Use <strong className="text-white">Add investment</strong> on Transactions
            and choose <strong className="text-white">Savings</strong> (not stocks/MF)
            when moving money to a savings pot. Full savings{" "}
            <em className="text-white/90">goals</em> are coming in the next phase.
          </p>
        </GlassCard>
          </>
        ) : null}
      </ContentSheet>
    </>
  );
}