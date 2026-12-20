import { AppHeader } from "@/components/layout/app-header";
import { ContentSheet } from "@/components/layout/content-sheet";
import { GlassCard } from "@/components/ui/glass-card";
import { Amount } from "@/components/ui/amount";
import { dashboardSummary } from "@/data/dummy";
import { allTransactions } from "@/data/dummy";

export default function IncomePage() {
  const incomes = allTransactions.filter((t) => t.type === "INCOME");

  return (
    <>
      <AppHeader
        title="Income"
        subtitle="Received vs expected"
        light
        showBack
        backHref="/more"
      />
      <ContentSheet className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <GlassCard variant="surface" className="p-4">
            <p className="text-xs text-slate-500">Received</p>
            <Amount
              paise={dashboardSummary.incomePaise}
              type="INCOME"
              className="mt-1 block text-xl font-semibold"
            />
          </GlassCard>
          <GlassCard variant="surface" className="p-4">
            <p className="text-xs text-slate-500">Expected</p>
            <Amount
              paise={dashboardSummary.expectedIncomePaise}
              className="mt-1 block text-xl font-semibold"
            />
          </GlassCard>
        </div>
        <ul className="space-y-2.5">
          {incomes.map((row) => (
            <GlassCard key={row.id} variant="surface" className="p-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="font-medium text-slate-900">{row.title}</p>
                  <p className="text-xs text-slate-500">{row.category}</p>
                </div>
                <Amount paise={row.amountPaise} type="INCOME" signed className="font-semibold" />
              </div>
            </GlassCard>
          ))}
        </ul>
        <button
          type="button"
          className="w-full rounded-2xl bg-slate-900 py-3.5 text-sm font-semibold text-white"
        >
          Add income
        </button>
      </ContentSheet>
    </>
  );
}