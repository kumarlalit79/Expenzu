"use client";

import { useMemo, useState } from "react";
import { AppHeader } from "@/components/layout/app-header";
import { ContentSheet } from "@/components/layout/content-sheet";
import { TransactionRow } from "@/components/transactions/transaction-row";
import { allTransactions } from "@/data/dummy";
import { Search } from "lucide-react";

const filters = ["All", "Income", "Expense", "Investment"] as const;

export default function TransactionsPage() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");

  const items = useMemo(() => {
    return allTransactions.filter((tx) => {
      const matchesFilter =
        filter === "All" ||
        (filter === "Income" && tx.type === "INCOME") ||
        (filter === "Expense" && tx.type === "EXPENSE") ||
        (filter === "Investment" && tx.type === "INVESTMENT");
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        tx.title.toLowerCase().includes(q) ||
        tx.category.toLowerCase().includes(q);
      return matchesFilter && matchesQuery;
    });
  }, [filter, query]);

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
            className="w-full rounded-2xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm outline-none ring-blue-500/30 placeholder:text-slate-400 focus:ring-2"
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
        <ul className="space-y-2.5">
          {items.map((tx) => (
            <li key={tx.id}>
              <TransactionRow
                title={tx.title}
                category={tx.category}
                date={tx.date}
                amountPaise={tx.amountPaise}
                type={tx.type}
                paymentMethod={tx.paymentMethod}
              />
            </li>
          ))}
        </ul>
      </ContentSheet>
    </>
  );
}