import { AppHeader } from "@/components/layout/app-header";
import { ContentSheet } from "@/components/layout/content-sheet";
import { GlassCard } from "@/components/ui/glass-card";
import { debts } from "@/data/dummy";
import { formatINR } from "@/lib/money";

export default function DebtsPage() {
  return (
    <>
      <AppHeader title="Debts" subtitle="People & repayments" light showBack backHref="/more" />
      <ContentSheet className="space-y-3">
        {debts.map((debt) => {
          const progress =
            debt.originalPaise > 0
              ? Math.round((debt.paidPaise / debt.originalPaise) * 100)
              : 100;
          return (
            <GlassCard key={debt.id} variant="surface" className="p-4">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-semibold text-slate-900">{debt.person}</p>
                  <p className="text-xs text-slate-500">{debt.notes}</p>
                </div>
                <p className="text-sm font-semibold text-slate-900">{progress}% paid</p>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs">
                <div className="rounded-xl bg-slate-50 p-2">
                  <p className="text-slate-500">Original</p>
                  <p className="mt-0.5 font-semibold text-slate-900">
                    {formatINR(debt.originalPaise)}
                  </p>
                </div>
                <div className="rounded-xl bg-slate-50 p-2">
                  <p className="text-slate-500">Paid</p>
                  <p className="mt-0.5 font-semibold text-emerald-600">
                    {formatINR(debt.paidPaise)}
                  </p>
                </div>
                <div className="rounded-xl bg-slate-50 p-2">
                  <p className="text-slate-500">Remaining</p>
                  <p className="mt-0.5 font-semibold text-slate-900">
                    {formatINR(debt.remainingPaise)}
                  </p>
                </div>
              </div>
              {debt.monthlyInstallmentPaise > 0 ? (
                <p className="mt-3 text-xs text-slate-500">
                  Auto plan: {formatINR(debt.monthlyInstallmentPaise)} / month (e.g. Karan ₹10k)
                </p>
              ) : null}
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-violet-600"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </GlassCard>
          );
        })}
      </ContentSheet>
    </>
  );
}