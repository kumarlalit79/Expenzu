import { AppHeader } from "@/components/layout/app-header";
import { ContentSheet } from "@/components/layout/content-sheet";
import { GlassCard } from "@/components/ui/glass-card";
import { CategoryDonut } from "@/components/charts/category-donut";
import { MonthlyBars } from "@/components/charts/monthly-bars";
import { Download } from "lucide-react";

const reportTypes = [
  "Monthly income report",
  "Monthly expense report",
  "Category-wise spending",
  "Payment method report",
  "Debt & EMI report",
  "Savings report",
];

export default function ReportsPage() {
  return (
    <>
      <AppHeader title="Reports" subtitle="Insights & export" light showBack backHref="/more" />
      <ContentSheet className="space-y-4">
        <GlassCard variant="surface" className="p-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="font-semibold text-slate-900">Quick download</p>
              <p className="text-xs text-slate-500">Weekly / monthly PDF (coming soon)</p>
            </div>
            <button
              type="button"
              className="flex size-10 items-center justify-center rounded-xl bg-slate-900 text-white"
              aria-label="Download report"
            >
              <Download className="size-4" />
            </button>
          </div>
        </GlassCard>

        <GlassCard variant="surface" className="p-4">
          <h2 className="mb-3 font-semibold text-slate-900">December snapshot</h2>
          <CategoryDonut />
          <MonthlyBars />
        </GlassCard>

        <ul className="space-y-2">
          {reportTypes.map((name) => (
            <li key={name}>
              <button
                type="button"
                className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-left text-sm font-medium text-slate-800"
              >
                {name}
              </button>
            </li>
          ))}
        </ul>
      </ContentSheet>
    </>
  );
}