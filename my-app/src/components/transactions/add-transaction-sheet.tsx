"use client";

import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { api } from "@/lib/api-client";
import { formatINR } from "@/lib/money";
import { currentMonthName } from "@/lib/month-label";
import { lightField } from "@/components/ui/field-classes";
import type { CategoryItem, PaymentMethodItem } from "@/types/finance";
import type { TransactionView } from "@/types/transaction";

type TxType = "INCOME" | "EXPENSE" | "INVESTMENT";

type Props = {
  open: boolean;
  onClose: () => void;
  defaultType?: TxType;
  /** When set, user cannot switch type (e.g. Add income from dashboard). */
  lockType?: TxType;
  /** Pre-select savings vs invest when opening for INVESTMENT. */
  investmentBucket?: "SAVINGS" | "INVESTMENT";
  /** When set, sheet edits this transaction instead of creating one. */
  editTransaction?: TransactionView | null;
  onCreated?: () => void;
};

const TITLE_HINT: Record<TxType, string> = {
  EXPENSE: "e.g. Lunch, Metro, Groceries",
  INCOME: "e.g. December salary, Freelance project",
  INVESTMENT: "e.g. SIP — Index fund, FD",
};

function defaultTitle(type: TxType, categories: CategoryItem[]) {
  const month = currentMonthName();
  if (type === "INCOME") {
    const salary = categories.find(
      (c) => c.kind === "INCOME" && c.name.toLowerCase() === "salary",
    );
    if (salary) return `${month} salary`;
    return `${month} income`;
  }
  return "";
}

export function AddTransactionSheet({
  open,
  onClose,
  defaultType = "EXPENSE",
  lockType,
  investmentBucket,
  editTransaction,
  onCreated,
}: Props) {
  const isEdit = Boolean(editTransaction);
  const [type, setType] = useState<TxType>(lockType ?? defaultType);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [paymentMethodId, setPaymentMethodId] = useState("");
  const [classification, setClassification] = useState("");
  const [savingsPot, setSavingsPot] = useState(false);
  const [categories, setCategories] = useState<CategoryItem[]>([]);
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethodItem[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const activeType =
    lockType ??
    (isEdit ? (editTransaction!.type as TxType) : type);

  useEffect(() => {
    if (!open) return;
    if (editTransaction) {
      setType(editTransaction.type as TxType);
      setTitle(editTransaction.title);
      setAmount(String(editTransaction.amountPaise / 100));
      setCategoryId(editTransaction.categoryId ?? "");
      setPaymentMethodId(editTransaction.paymentMethodId ?? "");
      const cls = editTransaction.classification ?? "";
      if (editTransaction.type === "INVESTMENT") {
        setSavingsPot(cls === "SAVINGS");
        setClassification("");
      } else if (editTransaction.type === "EXPENSE") {
        setClassification(cls === "NEED" || cls === "WANT" ? cls : "");
        setSavingsPot(false);
      } else {
        setClassification("");
        setSavingsPot(false);
      }
    } else {
      setType(lockType ?? defaultType);
      setSavingsPot(investmentBucket === "SAVINGS");
      setPaymentMethodId("");
    }
    setError(null);
    void (async () => {
      const [catRes, pmRes] = await Promise.all([
        api<{ items: CategoryItem[] }>("/api/categories"),
        api<{ items: PaymentMethodItem[] }>("/api/payment-methods"),
      ]);
      setCategories(catRes.items);
      setPaymentMethods(pmRes.items);
    })();
  }, [open, defaultType, lockType, investmentBucket, editTransaction]);

  useEffect(() => {
    if (!open || !categories.length || editTransaction) return;
    const t = lockType ?? type;
    if (t === "INCOME") {
      const salary =
        categories.find(
          (c) => c.kind === "INCOME" && c.name.toLowerCase() === "salary",
        ) ?? categories.find((c) => c.kind === "INCOME");
      setCategoryId(salary?.id ?? "");
      setTitle((prev) => prev || defaultTitle("INCOME", categories));
    } else if (t === "EXPENSE") {
      const first = categories.find((c) => c.kind === "EXPENSE");
      setCategoryId(first?.id ?? "");
    }
  }, [type, categories, open, lockType, editTransaction]);

  useEffect(() => {
    if (!open && !isEdit) {
      setTitle("");
      setAmount("");
      setClassification("");
      setSavingsPot(false);
    }
  }, [open, isEdit]);

  const heading = useMemo(() => {
    const prefix = isEdit ? "Edit" : "Add";
    if (activeType === "INCOME") return `${prefix} income`;
    if (activeType === "INVESTMENT") return `${prefix} investment`;
    return `${prefix} expense`;
  }, [activeType, isEdit]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  if (!open || !mounted) return null;

  const expenseCategories = categories.filter((c) => c.kind === "EXPENSE");
  const incomeCategories = categories.filter((c) => c.kind === "INCOME");
  const list = activeType === "INCOME" ? incomeCategories : expenseCategories;

  const selectedExpenseCategory =
    activeType === "EXPENSE"
      ? expenseCategories.find((c) => c.id === categoryId)
      : undefined;

  const showPayment =
    activeType === "EXPENSE" ||
    (activeType === "INVESTMENT" && paymentMethods.length > 0);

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
        activeType === "INVESTMENT"
          ? savingsPot
            ? "SAVINGS"
            : "INVESTMENT"
          : classification || null;
      const payload = {
        type: activeType,
        amount: Math.round(rupees * 100),
        title: title.trim(),
        date: editTransaction?.date ?? new Date().toISOString(),
        categoryId: activeType === "INVESTMENT" ? null : categoryId || null,
        paymentMethodId:
          activeType === "INCOME" ? null : paymentMethodId || null,
        classification: cls,
        status: "COMPLETED" as const,
      };
      if (editTransaction) {
        await api(`/api/transactions/${editTransaction.id}`, {
          method: "PATCH",
          json: payload,
        });
      } else {
        await api("/api/transactions", {
          method: "POST",
          json: payload,
        });
      }
      onCreated?.();
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save");
    } finally {
      setSaving(false);
    }
  }

  async function removeTransaction() {
    if (!editTransaction) return;
    const label =
      activeType === "EXPENSE"
        ? "expense"
        : activeType === "INCOME"
          ? "income entry"
          : "investment";
    if (!window.confirm(`Delete this ${label}? This cannot be undone.`)) return;
    setSaving(true);
    setError(null);
    try {
      await api(`/api/transactions/${editTransaction.id}`, {
        method: "DELETE",
      });
      onCreated?.();
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not delete");
    } finally {
      setSaving(false);
    }
  }

  const sheet = (
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center bg-slate-900/50 p-4 pb-[calc(6rem+var(--safe-bottom))] sm:items-center sm:pb-4 lg:pb-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-transaction-title"
    >
      <button
        type="button"
        className="absolute inset-0"
        aria-label="Close"
        onClick={onClose}
      />
      <form
        onSubmit={submit}
        className="relative z-10 flex max-h-[min(88dvh,calc(100dvh-7rem-var(--safe-bottom)))] w-full max-w-md flex-col overflow-hidden rounded-3xl bg-white shadow-xl sm:max-h-[min(90dvh,40rem)]"
      >
        <div className="scrollbar-hide min-h-0 flex-1 overflow-y-auto overscroll-contain p-5 pb-2">
        <h2
          id="add-transaction-title"
          className="text-lg font-semibold text-slate-900"
        >
          {heading}
        </h2>

        {!lockType && !isEdit ? (
          <div className="mt-4 flex gap-2">
            {(["EXPENSE", "INCOME", "INVESTMENT"] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setType(t)}
                className={`flex-1 rounded-xl py-2 text-xs font-semibold ${
                  activeType === t
                    ? "bg-slate-900 text-white"
                    : "bg-slate-100 text-slate-600"
                }`}
              >
                {t === "EXPENSE" ? "Expense" : t === "INCOME" ? "Income" : "Invest"}
              </button>
            ))}
          </div>
        ) : null}

        <label className="mt-4 block text-sm">
          <span className="text-slate-600">Title</span>
          <input
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className={lightField("mt-1")}
            placeholder={TITLE_HINT[activeType]}
          />
        </label>
        <label className="mt-3 block text-sm">
          <span className="text-slate-600">Amount (₹)</span>
          <input
            required
            inputMode="decimal"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className={lightField("mt-1")}
            placeholder="0.00"
          />
        </label>
        {activeType !== "INVESTMENT" ? (
          <label className="mt-3 block text-sm">
            <span className="text-slate-600">
              {activeType === "INCOME" ? "Income source" : "Category"}
            </span>
            <select
              value={categoryId}
              onChange={(e) => {
                setCategoryId(e.target.value);
                if (activeType === "INCOME") {
                  const cat = incomeCategories.find((c) => c.id === e.target.value);
                  if (cat?.name.toLowerCase() === "salary") {
                    setTitle(`${currentMonthName()} salary`);
                  } else if (cat?.name.toLowerCase() === "freelance") {
                    setTitle(`${currentMonthName()} freelance`);
                  }
                }
              }}
              className={lightField("mt-1")}
            >
              {list.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
            {selectedExpenseCategory?.budgetPaise ? (
              <p className="mt-1.5 text-xs text-sky-700">
                {selectedExpenseCategory.name} envelope:{" "}
                {formatINR(
                  Math.max(
                    0,
                    selectedExpenseCategory.budgetPaise -
                      selectedExpenseCategory.spentPaise,
                  ),
                )}{" "}
                left of {formatINR(selectedExpenseCategory.budgetPaise)} — comes
                from this cap, not your main balance.
              </p>
            ) : null}
          </label>
        ) : null}
        {showPayment ? (
          <label className="mt-3 block text-sm">
            <span className="text-slate-600">
              {activeType === "INVESTMENT"
                ? "Paid via (optional)"
                : "Payment method"}
            </span>
            <select
              value={paymentMethodId}
              onChange={(e) => setPaymentMethodId(e.target.value)}
              className={lightField("mt-1")}
            >
              <option value="">—</option>
              {paymentMethods.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </label>
        ) : null}
        {activeType === "EXPENSE" ? (
          <label className="mt-3 block text-sm">
            <span className="text-slate-600">Need / want</span>
            <select
              value={classification}
              onChange={(e) => setClassification(e.target.value)}
              className={lightField("mt-1")}
            >
              <option value="">—</option>
              <option value="NEED">Need</option>
              <option value="WANT">Want</option>
            </select>
          </label>
        ) : null}

        {activeType === "INVESTMENT" ? (
          <div className="mt-3 flex gap-2">
            <button
              type="button"
              onClick={() => setSavingsPot(false)}
              className={`flex-1 rounded-xl py-2 text-xs font-semibold ${
                !savingsPot
                  ? "bg-slate-900 text-white"
                  : "bg-slate-100 text-slate-600"
              }`}
            >
              Invest (MF, stocks…)
            </button>
            <button
              type="button"
              onClick={() => setSavingsPot(true)}
              className={`flex-1 rounded-xl py-2 text-xs font-semibold ${
                savingsPot
                  ? "bg-sky-600 text-white"
                  : "bg-slate-100 text-slate-600"
              }`}
            >
              Savings pot
            </button>
          </div>
        ) : null}
        </div>

        <div className="shrink-0 border-t border-slate-100 bg-white p-5 pt-3">
          {error ? <p className="mb-3 text-sm text-red-600">{error}</p> : null}
          <div className={isEdit ? "flex gap-2" : undefined}>
            {isEdit ? (
              <button
                type="button"
                disabled={saving}
                onClick={() => void removeTransaction()}
                className="w-full rounded-2xl border border-red-200 bg-red-50 py-3.5 text-sm font-semibold text-red-700 disabled:opacity-60"
              >
                Delete
              </button>
            ) : null}
            <button
              type="submit"
              disabled={saving}
              className="w-full rounded-2xl bg-slate-900 py-3.5 text-sm font-semibold text-white disabled:opacity-60"
            >
              {saving ? "Saving…" : isEdit ? "Save changes" : "Save"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );

  return createPortal(sheet, document.body);
}