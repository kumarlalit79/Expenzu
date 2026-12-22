"use client";

import { useCallback, useEffect, useState } from "react";
import { AppHeader } from "@/components/layout/app-header";
import { ContentSheet } from "@/components/layout/content-sheet";
import { GlassCard } from "@/components/ui/glass-card";
import { formatINR } from "@/lib/money";
import { api } from "@/lib/api-client";
import { lightField } from "@/components/ui/field-classes";
import type { CategoryItem } from "@/types/finance";
import { SkeletonCategoryCards } from "@/components/ui/skeleton";

const card = "p-4 text-white";

export default function CategoriesPage() {
  const [items, setItems] = useState<CategoryItem[]>([]);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api<{ items: CategoryItem[] }>("/api/categories");
      setItems(res.items.filter((c) => c.kind === "EXPENSE"));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  async function createCategory() {
    const trimmed = name.trim();
    if (!trimmed) return;
    await api("/api/categories", {
      method: "POST",
      json: { name: trimmed, kind: "EXPENSE" },
    });
    setName("");
    await load();
  }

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
        {loading && items.length === 0 ? <SkeletonCategoryCards /> : null}
        {items.map((cat) => {
          const budget = cat.budgetPaise || 1;
          const pct = cat.budgetPaise
            ? Math.round((cat.spentPaise / budget) * 100)
            : 0;
          return (
            <GlassCard key={cat.id} variant="surface" className={card}>
              <div className="flex items-start gap-3">
                <div
                  className="flex size-12 items-center justify-center rounded-2xl text-lg font-semibold"
                  style={{ background: `${cat.color}22`, color: cat.color }}
                >
                  {cat.name.slice(0, 1)}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-semibold text-white">{cat.name}</p>
                    {cat.budgetPaise ? (
                      <span className="text-xs font-medium text-white/60">{pct}%</span>
                    ) : null}
                  </div>
                  <p className="text-xs text-white/60">
                    Spent {formatINR(cat.spentPaise)}
                    {cat.budgetPaise
                      ? ` / ${formatINR(cat.budgetPaise)}`
                      : " this month"}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {cat.subcategories.map((sub) => (
                      <span
                        key={sub.id}
                        className="rounded-full bg-white/10 px-2.5 py-1 text-[11px] text-white/75"
                      >
                        {sub.name}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </GlassCard>
          );
        })}
        <div className="flex gap-2">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="New category name"
            className={lightField("flex-1 text-sm")}
          />
          <button
            type="button"
            onClick={() => void createCategory()}
            className="shrink-0 rounded-2xl bg-white px-4 text-sm font-semibold text-slate-900"
          >
            Add
          </button>
        </div>
      </ContentSheet>
    </>
  );
}