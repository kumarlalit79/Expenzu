import { AppHeader } from "@/components/layout/app-header";
import { ContentSheet } from "@/components/layout/content-sheet";
import { GlassCard } from "@/components/ui/glass-card";
import { wishlist } from "@/data/dummy";
import { formatINR } from "@/lib/money";

export default function WishlistPage() {
  const plannedTotal = wishlist
    .filter((w) => w.status === "PLANNED" || w.status === "SAVING")
    .reduce((sum, w) => sum + w.pricePaise, 0);

  return (
    <>
      <AppHeader title="Wishlist" subtitle="Future purchases" light showBack backHref="/more" />
      <ContentSheet className="space-y-4">
        <GlassCard variant="surface" className="p-4">
          <p className="text-sm text-slate-500">Total planned spending</p>
          <p className="text-2xl font-semibold text-slate-900">{formatINR(plannedTotal)}</p>
        </GlassCard>
        <ul className="space-y-3">
          {wishlist.map((item) => (
            <GlassCard key={item.id} variant="surface" className="p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-semibold text-slate-900">{item.name}</p>
                  <p className="text-xs text-slate-500">
                    {item.category} · {item.priority} priority · {item.plannedDate}
                  </p>
                </div>
                <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-700">
                  {item.status}
                </span>
              </div>
              <p className="mt-2 text-lg font-semibold text-slate-900">
                {formatINR(item.pricePaise)}
              </p>
            </GlassCard>
          ))}
        </ul>
      </ContentSheet>
    </>
  );
}