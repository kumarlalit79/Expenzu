import { AppHeader } from "@/components/layout/app-header";
import { ContentSheet } from "@/components/layout/content-sheet";
import {
  ExpenseBubbleSummary,
  ExpenseBubbles,
} from "@/components/analytics/expense-bubbles";
import { MonthlyBars } from "@/components/charts/monthly-bars";
import { GlassCard } from "@/components/ui/glass-card";
import { needsWantsInvestments, paymentMethodBreakdown } from "@/data/dummy";
import { formatINR } from "@/lib/money";

export default function AnalyticsPage() {
  return (
    <>
      <AppHeader title="Analytics" subtitle="Needs, wants & trends" light />
      <ExpenseBubbles />
      <ContentSheet className="space-y-5">
        <GlassCard variant="surface" className="p-4">
          <h2 className="font-semibold text-slate-900">Expense bubbles</h2>
          <ExpenseBubbleSummary />
        </GlassCard>

        <GlassCard variant="surface" className="p-4">
          <h2 className="mb-3 font-semibold text-slate-900">Needs vs wants</h2>
          <div className="space-y-3">
            {needsWantsInvestments.map((row) => (
              <div key={row.label}>
                <div className="mb-1 flex items-center justify-between text-sm">
                  <span className="text-slate-600">{row.label}</span>
                  <span className="font-medium text-slate-900">
                    {row.value}% · {formatINR(row.amountPaise)}
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${row.value}%`, background: row.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard variant="surface" className="p-4">
          <h2 className="mb-3 font-semibold text-slate-900">Payment methods</h2>
          <ul className="space-y-2">
            {paymentMethodBreakdown.map((pm) => (
              <li
                key={pm.name}
                className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2 text-sm"
              >
                <span className="text-slate-700">{pm.name}</span>
                <span className="font-semibold text-slate-900">
                  {pm.percent}% · {formatINR(pm.amountPaise)}
                </span>
              </li>
            ))}
          </ul>
        </GlassCard>

        <GlassCard variant="surface" className="p-4">
          <h2 className="mb-2 font-semibold text-slate-900">Monthly comparison</h2>
          <MonthlyBars />
        </GlassCard>
      </ContentSheet>
    </>
  );
}