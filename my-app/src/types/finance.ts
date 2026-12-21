import type { TransactionView } from "@/types/transaction";

export type DashboardPayload = {
  year: number;
  month: number;
  monthLabel: string;
  summary: {
    incomePaise: number;
    expectedIncomePaise: number;
    expensesPaise: number;
    investmentsPaise: number;
    savingsPaise: number;
    remainingPaise: number;
    monthChangePercent: number;
  };
  categorySpending: {
    name: string;
    amountPaise: number;
    color: string;
    percent: number;
  }[];
  needsWantsInvestments: {
    label: string;
    key: string;
    value: number;
    amountPaise: number;
    color: string;
  }[];
  paymentMethodBreakdown: {
    name: string;
    amountPaise: number;
    percent: number;
  }[];
  spendingTrend: { day: string; amount: number }[];
  monthlyComparison: { month: string; income: number; expense: number }[];
  recentTransactions: TransactionView[];
  bubbleCategories: {
    name: string;
    percent: number;
    amountPaise: number;
    size: number;
  }[];
};

export type CategoryItem = {
  id: string;
  name: string;
  icon: string;
  color: string;
  kind: string;
  spentPaise: number;
  budgetPaise: number;
  subcategories: {
    id: string;
    name: string;
    color: string;
    spentPaise: number;
  }[];
};

export type PaymentMethodItem = {
  id: string;
  name: string;
  icon: string;
  usagePercent: number;
  spentPaise: number;
};

export type BudgetPayload = {
  month: string;
  salaryPaise: number;
  allocations: {
    key: string;
    label: string;
    color: string;
    targetPaise: number;
    spentPaise: number;
  }[];
};

export type AuthUser = {
  id: string;
  mobile: string;
  name?: string | null;
};