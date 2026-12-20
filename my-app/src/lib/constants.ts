export const TRANSACTION_TYPES = [
  "INCOME",
  "EXPENSE",
  "INVESTMENT",
  "TRANSFER",
  "EMI_PAYMENT",
  "DEBT_REPAYMENT",
  "DEBT_BORROWED",
  "LENT",
  "LENT_RETURNED",
  "REFUND",
] as const;
export type TransactionType = (typeof TRANSACTION_TYPES)[number];

export const TYPE_META: Record<
  TransactionType,
  { flow: "IN" | "OUT" | "NONE"; isExpense: boolean }
> = {
  INCOME: { flow: "IN", isExpense: false },
  EXPENSE: { flow: "OUT", isExpense: true },
  INVESTMENT: { flow: "OUT", isExpense: false },
  TRANSFER: { flow: "NONE", isExpense: false },
  EMI_PAYMENT: { flow: "OUT", isExpense: false },
  DEBT_REPAYMENT: { flow: "OUT", isExpense: false },
  DEBT_BORROWED: { flow: "IN", isExpense: false },
  LENT: { flow: "OUT", isExpense: false },
  LENT_RETURNED: { flow: "IN", isExpense: false },
  REFUND: { flow: "IN", isExpense: false },
};

export const TRANSACTION_STATUSES = ["COMPLETED", "EXPECTED"] as const;
export type TransactionStatus = (typeof TRANSACTION_STATUSES)[number];
