import { GlassCard } from "@/components/ui/glass-card";
import { Amount } from "@/components/ui/amount";

type Props = {
  incomePaise: number;
  expensesPaise: number;
  investmentsPaise: number;
  savingsPaise: number;
};

export function StatGrid({
  incomePaise,
  expensesPaise,
  investmentsPaise,
  savingsPaise,
}: Props) {
  const stats = [
    { label: "Income", paise: incomePaise, type: "INCOME" as const },
    { label: "Expenses", paise: expensesPaise, type: "EXPENSE" as const },
    {
      label: "Investments",
      paise: investmentsPaise,
      type: "INVESTMENT" as const,
    },
    { label: "Savings", paise: savingsPaise, type: "NEUTRAL" as const },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {stats.map((stat) => (
        <GlassCard key={stat.label} variant="surface" className="p-4">
          <p className="text-xs text-white/55">{stat.label}</p>
          <Amount
            paise={stat.paise}
            type={stat.type}
            className="mt-1 block text-lg font-semibold text-white"
          />
        </GlassCard>
      ))}
    </div>
  );
}