import { AppHeader } from "@/components/layout/app-header";
import { ContentSheet } from "@/components/layout/content-sheet";
import { GlassCard } from "@/components/ui/glass-card";
import { savingsGoals } from "@/data/dummy";
import { formatINR } from "@/lib/money";

export default function SavingsPage() {
  return (
    <>
      <AppHeader title="Savings goals" subtitle="Progress & targets" light showBack backHref="/more" />
      <ContentSheet className="space-y-3">
        {savingsGoals.map((goal) => {
          const pct = Math.min(
            100,
            Math.round((goal.currentPaise / goal.targetPaise) * 100),
          );
          return (
            <GlassCard key={goal.id} variant="surface" className="p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-semibold text-slate-900">{goal.name}</p>
                  <p className="text-xs text-slate-500">Target by {goal.targetDate}</p>
                </div>
                <span className="text-sm font-semibold text-slate-900">{pct}%</span>
              </div>
              <p className="mt-2 text-sm text-slate-600">
                {formatINR(goal.currentPaise)} of {formatINR(goal.targetPaise)}
              </p>
              <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-sky-500"
                  style={{ width: `${pct}%` }}
                />
              </div>
              <p className="mt-2 text-xs text-slate-500">
                Remaining {formatINR(Math.max(0, goal.targetPaise - goal.currentPaise))} ·{" "}
                {goal.status}
              </p>
            </GlassCard>
          );
        })}
      </ContentSheet>
    </>
  );
}