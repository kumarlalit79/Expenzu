import { api } from "@/lib/api-client";
import type { TransactionView } from "@/types/transaction";

export async function confirmAndDeleteTransaction(
  tx: TransactionView,
): Promise<boolean> {
  const label =
    tx.type === "EXPENSE"
      ? "expense"
      : tx.type === "INCOME"
        ? "income entry"
        : "investment";
  if (!window.confirm(`Delete this ${label}? This cannot be undone.`)) {
    return false;
  }
  await api(`/api/transactions/${tx.id}`, { method: "DELETE" });
  return true;
}