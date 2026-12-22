"use client";

import { useCallback, useEffect, useState } from "react";
import { AppHeader } from "@/components/layout/app-header";
import { ContentSheet } from "@/components/layout/content-sheet";
import { GlassCard } from "@/components/ui/glass-card";
import { Amount } from "@/components/ui/amount";
import { AddTransactionSheet } from "@/components/transactions/add-transaction-sheet";
import { api } from "@/lib/api-client";
import type { DashboardPayload } from "@/types/finance";
import type { TransactionView } from "@/types/transaction";
import {
  SkeletonStatGrid,
  SkeletonTransactionRows,
} from "@/components/ui/skeleton";

export default function IncomePage() {
  const [summary, setSummary] = useState<DashboardPayload["summary"] | null>(null);
  const [incomes, setIncomes] = useState<TransactionView[]>([]);
  const [addOpen, setAddOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const [dash, tx] = await Promise.all([
        api<DashboardPayload>("/api/dashboard"),
        api<{ items: TransactionView[] }>("/api/transactions?type=INCOME&limit=50"),
      ]);
      setSummary(dash.summary);
      setIncomes(tx.items);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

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
        {loading && !summary ? (
          <>
            <SkeletonStatGrid tone="light" />
            <SkeletonTransactionRows count={6} tone="light" />
          </>
        ) : null}
        {summary ? (
          <>
            <div className="grid grid-cols-2 gap-3">
              <GlassCard variant="surface" className="p-4">
                <p className="text-xs text-slate-500">Received</p>
                <Amount
                  paise={summary.incomePaise}
                  type="INCOME"
                  className="mt-1 block text-xl font-semibold"
                />
              </GlassCard>
              <GlassCard variant="surface" className="p-4">
                <p className="text-xs text-slate-500">Expected</p>
                <Amount
                  paise={summary.expectedIncomePaise ?? 0}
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
                    <Amount
                      paise={row.amountPaise}
                      type="INCOME"
                      signed
                      className="font-semibold"
                    />
                  </div>
                </GlassCard>
              ))}
            </ul>
          </>
        ) : null}
        <button
          type="button"
          onClick={() => setAddOpen(true)}
          className="w-full rounded-2xl bg-slate-900 py-3.5 text-sm font-semibold text-white"
        >
          Add income
        </button>
      </ContentSheet>
      <AddTransactionSheet
        open={addOpen}
        defaultType="INCOME"
        lockType="INCOME"
        onClose={() => setAddOpen(false)}
        onCreated={load}
      />
    </>
  );
}