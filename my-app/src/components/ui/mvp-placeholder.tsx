import { GlassCard } from "@/components/ui/glass-card";

export function MvpPlaceholder({
  title,
  description = "This section is planned for a later phase. MVP includes income, expenses, categories, budgets, and dashboard analytics.",
}: {
  title: string;
  description?: string;
}) {
  return (
    <GlassCard variant="surface" className="p-6 text-center">
      <p className="font-semibold text-slate-900">{title}</p>
      <p className="mt-2 text-sm text-slate-600">{description}</p>
    </GlassCard>
  );
}