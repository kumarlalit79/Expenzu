"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { AppHeader } from "@/components/layout/app-header";
import { ContentSheet } from "@/components/layout/content-sheet";
import { TransactionRow } from "@/components/transactions/transaction-row";
import { AddTransactionSheet } from "@/components/transactions/add-transaction-sheet";
import { api } from "@/lib/api-client";
import type { TransactionView } from "@/types/transaction";
import { lightField } from "@/components/ui/field-classes";
import { Search } from "lucide-react";
import { SkeletonTransactionRows } from "@/components/ui/skeleton";
import { confirmAndDeleteTransaction } from "@/lib/delete-transaction";

const filters = ["All", "Income", "Expense", "Investment"] as const;

export default function TransactionsPage() {
  const [items, setItems] = useState<TransactionView[]>([]);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [addOpen, setAddOpen] = useState(false);
  const [editTx, setEditTx] = useState<TransactionView | null>(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
    const q = query.trim();
    const type =
      filter === "Income"
        ? "INCOME"
        : filter === "Expense"
          ? "EXPENSE"
          : filter === "Investment"
            ? "INVESTMENT"
            : undefined;
    const params = new URLSearchParams({ limit: "100" });
    if (q) params.set("q", q);
    if (type) params.set("type", type);
    const res = await api<{ items: TransactionView[] }>(
      `/api/transactions?${params}`,
    );
    setItems(res.items);
    } finally {
      setLoading(false);
    }
  }, [filter, query]);

  useEffect(() => {
    const t = setTimeout(() => void load(), query ? 300 : 0);
    return () => clearTimeout(t);
  }, [load, query]);

  const visible = useMemo(() => items, [items]);

  async function handleDelete(tx: TransactionView) {
    const ok = await confirmAndDeleteTransaction(tx);
    if (ok) await load();
  }

  function closeSheet() {
    setAddOpen(false);
    setEditTx(null);
  }

  return (
    <>
      <AppHeader title="Transactions" subtitle="Search & filter history" light />
      <ContentSheet>
        <div className="relative mb-4">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search title or category"
            className={lightField(
              "py-3 pl-10 pr-4 text-sm ring-blue-500/30 focus:ring-2",
            )}
          />
        </div>
        <div className="scrollbar-hide mb-5 flex gap-2 overflow-x-auto pb-1">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition ${
                filter === f
                  ? "bg-slate-900 text-white"
                  : "bg-white text-slate-600 ring-1 ring-slate-200"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setAddOpen(true)}
          className="mb-4 w-full rounded-2xl bg-slate-900 py-3 text-sm font-semibold text-white"
        >
          + Add transaction
        </button>
        {loading && visible.length === 0 ? (
          <SkeletonTransactionRows count={8} tone="light" />
        ) : (
        <ul className="space-y-2.5">
          {visible.map((tx) => (
            <li key={tx.id}>
              <TransactionRow
                title={tx.title}
                category={tx.category}
                date={tx.date}
                amountPaise={tx.amountPaise}
                type={tx.type as "INCOME" | "EXPENSE" | "INVESTMENT"}
                paymentMethod={tx.paymentMethod}
                onEdit={() => setEditTx(tx)}
                onDelete={() => void handleDelete(tx)}
              />
            </li>
          ))}
          {!visible.length ? (
            <li className="text-sm text-slate-500">No transactions found.</li>
          ) : null}
        </ul>
        )}
      </ContentSheet>
      <AddTransactionSheet
        open={addOpen || editTx !== null}
        editTransaction={editTx}
        onClose={closeSheet}
        onCreated={load}
      />
    </>
  );
}