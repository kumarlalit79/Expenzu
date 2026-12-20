import { AppHeader } from "@/components/layout/app-header";
import { ContentSheet } from "@/components/layout/content-sheet";
import { GlassCard } from "@/components/ui/glass-card";
import { Amount } from "@/components/ui/amount";
import { monthlyBudget } from "@/data/dummy";
import { formatINR } from "@/lib/money";

export default function BudgetPage() {
  return (
    <>
      <AppHeader title="Budget" subtitle="50/30/20 style allocation" light />
      <ContentSheet className="space-y-4">
        <GlassCard variant="surface" className="p-5">
          <p className="text-sm text-slate-500">December salary target</p>
          <Amount
            paise={monthlyBudget.salaryPaise}
            className="mt-1 block text-3xl font-semibold"
          />
        </GlassCard>

        {monthlyBudget.allocations.map((slot) => {
          const pct = Math.min(
            100,
            Math.round((slot.spentPaise / slot.targetPaise) * 100),
          );
          const exceeded = slot.spentPaise > slot.targetPaise;
          return (
            <GlassCard key={slot.label} variant="surface" className="p-4">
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
                  {exceeded ? "Over" : `${pct}%`}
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
              <p className="mt-2 text-xs text-slate-500">
                Remaining {formatINR(Math.max(0, slot.targetPaise - slot.spentPaise))}
              </p>
            </GlassCard>
          );
        })}
      </ContentSheet>
    </>
  );
}