import { AppHeader } from "@/components/layout/app-header";
import { ContentSheet } from "@/components/layout/content-sheet";
import { GlassCard } from "@/components/ui/glass-card";
import { Amount } from "@/components/ui/amount";
import { emis } from "@/data/dummy";
import { formatINR } from "@/lib/money";

export default function EmiPage() {
  return (
    <>
      <AppHeader title="EMI & Loans" subtitle="Installments & balance" light showBack backHref="/more" />
      <ContentSheet className="space-y-4">
        {emis.map((loan) => {
          const progress = Math.round(
            (loan.paidInstallments / loan.totalInstallments) * 100,
          );
          return (
            <GlassCard key={loan.id} variant="surface" className="p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-semibold text-slate-900">{loan.name}</p>
                  <p className="text-xs text-slate-500">
                    {loan.lender} · {loan.interestRate}% · Next {loan.nextDue}
                  </p>
                </div>
                <p className="text-sm font-semibold text-slate-900">
                  {loan.paidInstallments}/{loan.totalInstallments}
                </p>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                <div>
                  <p className="text-xs text-slate-500">Monthly EMI</p>
                  <Amount paise={loan.monthlyEmiPaise} className="font-semibold" />
                </div>
                <div>
                  <p className="text-xs text-slate-500">Outstanding</p>
                  <p className="font-semibold text-slate-900">
                    {formatINR(loan.outstandingPaise)}
                  </p>
                </div>
              </div>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-blue-600"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <button
                type="button"
                className="mt-4 w-full rounded-xl bg-slate-900 py-2.5 text-sm font-medium text-white"
              >
                Mark installment paid
              </button>
            </GlassCard>
          );
        })}
      </ContentSheet>
    </>
  );
}