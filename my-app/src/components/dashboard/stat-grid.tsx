import { GlassCard } from "@/components/ui/glass-card";
import { Amount } from "@/components/ui/amount";
import { dashboardSummary } from "@/data/dummy";

const stats = [
  { label: "Income", paise: dashboardSummary.incomePaise, type: "INCOME" as const },
  { label: "Expenses", paise: dashboardSummary.expensesPaise, type: "EXPENSE" as const },
  {
    label: "Investments",
    paise: dashboardSummary.investmentsPaise,
    type: "INVESTMENT" as const,
  },
  {
    label: "Savings",
    paise: dashboardSummary.savingsPaise,
    type: "NEUTRAL" as const,
  },
];

export function StatGrid() {
  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {stats.map((stat) => (
        <GlassCard key={stat.label} variant="surface" className="p-4">
          <p className="text-xs text-slate-500">{stat.label}</p>
          <Amount
            paise={stat.paise}
            type={stat.type}
            className="mt-1 block text-lg font-semibold"
          />
        </GlassCard>
      ))}
    </div>
  );
}