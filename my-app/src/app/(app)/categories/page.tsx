import { AppHeader } from "@/components/layout/app-header";
import { ContentSheet } from "@/components/layout/content-sheet";
import { GlassCard } from "@/components/ui/glass-card";
import { categories } from "@/data/dummy";
import { formatINR } from "@/lib/money";

export default function CategoriesPage() {
  return (
    <>
      <AppHeader
        title="Categories"
        subtitle="Your financial structure"
        light
        showBack
        backHref="/more"
      />
      <ContentSheet className="space-y-3">
        {categories.map((cat) => {
          const pct = Math.round((cat.spentPaise / cat.budgetPaise) * 100);
          return (
            <GlassCard key={cat.id} variant="surface" className="p-4">
              <div className="flex items-start gap-3">
                <div
                  className="flex size-12 items-center justify-center rounded-2xl text-xl"
                  style={{ background: `${cat.color}18` }}
                >
                  {cat.icon}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-semibold text-slate-900">{cat.name}</p>
                    <span className="text-xs font-medium text-slate-500">{pct}%</span>
                  </div>
                  <p className="text-xs text-slate-500">
                    {formatINR(cat.spentPaise)} / {formatINR(cat.budgetPaise)}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {cat.subcategories.map((sub) => (
                      <span
                        key={sub}
                        className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] text-slate-600"
                      >
                        {sub}
                      </span>
                    ))}
                  </div>
                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${Math.min(pct, 100)}%`, background: cat.color }}
                    />
                  </div>
                </div>
              </div>
            </GlassCard>
          );
        })}
        <button
          type="button"
          className="w-full rounded-2xl border border-dashed border-slate-300 bg-white py-3.5 text-sm font-semibold text-slate-700"
        >
          + Create category
        </button>
      </ContentSheet>
    </>
  );
}