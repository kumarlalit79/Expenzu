import { AppHeader } from "@/components/layout/app-header";
import { ContentSheet } from "@/components/layout/content-sheet";
import { GlassCard } from "@/components/ui/glass-card";
import { Amount } from "@/components/ui/amount";
import { bills } from "@/data/dummy";
import { cn } from "@/lib/cn";

const statusStyle = {
  UPCOMING: "bg-sky-50 text-sky-700",
  DUE: "bg-amber-50 text-amber-700",
  PAID: "bg-emerald-50 text-emerald-700",
  OVERDUE: "bg-red-50 text-red-700",
} as const;

export default function BillsPage() {
  return (
    <>
      <AppHeader title="Bills" subtitle="Recurring payments" light showBack backHref="/more" />
      <ContentSheet className="space-y-3">
        {bills.map((bill) => (
          <GlassCard key={bill.id} variant="surface" className="p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-semibold text-slate-900">{bill.name}</p>
                <p className="text-xs text-slate-500">
                  Due {bill.dueDate} · {bill.frequency} · {bill.category}
                </p>
              </div>
              <span
                className={cn(
                  "rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide",
                  statusStyle[bill.status],
                )}
              >
                {bill.status}
              </span>
            </div>
            <Amount paise={bill.amountPaise} className="mt-3 block text-lg font-semibold" />
          </GlassCard>
        ))}
      </ContentSheet>
    </>
  );
}