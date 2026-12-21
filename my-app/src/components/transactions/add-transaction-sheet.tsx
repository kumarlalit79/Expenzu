"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api-client";
import type { CategoryItem, PaymentMethodItem } from "@/types/finance";

type TxType = "INCOME" | "EXPENSE" | "INVESTMENT";

type Props = {
  open: boolean;
  onClose: () => void;
  defaultType?: TxType;
  onCreated?: () => void;
};

export function AddTransactionSheet({
  open,
  onClose,
  defaultType = "EXPENSE",
  onCreated,
}: Props) {
  const [type, setType] = useState<TxType>(defaultType);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [paymentMethodId, setPaymentMethodId] = useState("");
  const [classification, setClassification] = useState("");
  const [categories, setCategories] = useState<CategoryItem[]>([]);
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethodItem[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!open) return;
    setType(defaultType);
    setError(null);
    void (async () => {
      const [catRes, pmRes] = await Promise.all([
        api<{ items: CategoryItem[] }>("/api/categories"),
        api<{ items: PaymentMethodItem[] }>("/api/payment-methods"),
      ]);
      setCategories(catRes.items);
      setPaymentMethods(pmRes.items);
    })();
  }, [open, defaultType]);

  useEffect(() => {
    if (!open) return;
    const kind = type === "INCOME" ? "INCOME" : "EXPENSE";
    const match = categories.find((c) => c.kind === kind);
    setCategoryId(match?.id ?? "");
  }, [type, categories, open]);

  if (!open) return null;

  const expenseCategories = categories.filter((c) => c.kind === "EXPENSE");
  const incomeCategories = categories.filter((c) => c.kind === "INCOME");
  const list = type === "INCOME" ? incomeCategories : expenseCategories;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      const rupees = Number(amount);
      if (!Number.isFinite(rupees) || rupees <= 0) {
        setError("Enter a valid amount");
        return;
      }
      const cls =
        type === "INVESTMENT"
          ? "INVESTMENT"
          : classification || null;
      await api("/api/transactions", {
        method: "POST",
        json: {
          type,
          amount: Math.round(rupees * 100),
          title: title.trim(),
          date: new Date().toISOString(),
          categoryId: type === "INVESTMENT" ? null : categoryId || null,
          paymentMethodId: paymentMethodId || null,
          classification: cls,
          status: "COMPLETED",
        },
      });
      setTitle("");
      setAmount("");
      onCreated?.();
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/50 p-4 sm:items-center">
      <button
        type="button"
        className="absolute inset-0"
        aria-label="Close"
        onClick={onClose}
      />
      <form
        onSubmit={submit}
        className="relative z-10 w-full max-w-md rounded-3xl bg-white p-5 shadow-xl"
      >
        <h2 className="text-lg font-semibold text-slate-900">Add transaction</h2>
        <div className="mt-4 flex gap-2">
          {(["EXPENSE", "INCOME", "INVESTMENT"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setType(t)}
              className={`flex-1 rounded-xl py-2 text-xs font-semibold ${
                type === t
                  ? "bg-slate-900 text-white"
                  : "bg-slate-100 text-slate-600"
              }`}
            >
              {t === "EXPENSE" ? "Expense" : t === "INCOME" ? "Income" : "Invest"}
            </button>
          ))}
        </div>

        <label className="mt-4 block text-sm">
          <span className="text-slate-600">Title</span>
          <input
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="mt-1 w-full rounded-2xl border border-slate-200 px-4 py-3"
            placeholder="e.g. Lunch"
          />
        </label>
        <label className="mt-3 block text-sm">
          <span className="text-slate-600">Amount (₹)</span>
          <input
            required
            inputMode="decimal"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="mt-1 w-full rounded-2xl border border-slate-200 px-4 py-3"
            placeholder="0.00"
          />
        </label>
        {type !== "INVESTMENT" ? (
          <label className="mt-3 block text-sm">
            <span className="text-slate-600">Category</span>
            <select
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              className="mt-1 w-full rounded-2xl border border-slate-200 px-4 py-3"
            >
              {list.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </label>
        ) : null}
        <label className="mt-3 block text-sm">
          <span className="text-slate-600">Payment method</span>
          <select
            value={paymentMethodId}
            onChange={(e) => setPaymentMethodId(e.target.value)}
            className="mt-1 w-full rounded-2xl border border-slate-200 px-4 py-3"
          >
            <option value="">—</option>
            {paymentMethods.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </label>
        {type === "EXPENSE" ? (
          <label className="mt-3 block text-sm">
            <span className="text-slate-600">Need / want</span>
            <select
              value={classification}
              onChange={(e) => setClassification(e.target.value)}
              className="mt-1 w-full rounded-2xl border border-slate-200 px-4 py-3"
            >
              <option value="">—</option>
              <option value="NEED">Need</option>
              <option value="WANT">Want</option>
            </select>
          </label>
        ) : null}
        {type === "INVESTMENT" ? (
          <input type="hidden" name="classification" value="INVESTMENT" />
        ) : null}

        {error ? <p className="mt-3 text-sm text-red-600">{error}</p> : null}

        <button
          type="submit"
          disabled={saving}
          className="mt-5 w-full rounded-2xl bg-slate-900 py-3.5 text-sm font-semibold text-white disabled:opacity-60"
        >
          {saving ? "Saving…" : "Save"}
        </button>
      </form>
    </div>
  );
}