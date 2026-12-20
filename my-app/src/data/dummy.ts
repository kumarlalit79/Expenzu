export type Classification = "NEED" | "WANT" | "INVESTMENT";

export const dummyUser = {
  name: "Lalit Kumar",
  username: "lalit",
  email: "lalit@expenzu.app",
  avatarInitials: "LK",
  currency: "INR" as const,
};

export const monthLabel = "December 2026";

export const dashboardSummary = {
  incomePaise: 7200000,
  expectedIncomePaise: 7000000,
  expensesPaise: 4285600,
  investmentsPaise: 1000000,
  savingsPaise: 1500000,
  remainingPaise: 1914400,
  debtOutstandingPaise: 2000000,
  savingsGoalsProgress: 62,
  monthChangePercent: 2.46,
};

export const categorySpending = [
  { name: "Food", amountPaise: 842000, color: "#3b82f6", percent: 20 },
  { name: "Housing", amountPaise: 1200000, color: "#6366f1", percent: 28 },
  { name: "Transport", amountPaise: 320000, color: "#22c55e", percent: 7 },
  { name: "Shopping", amountPaise: 580000, color: "#f59e0b", percent: 14 },
  { name: "Utilities", amountPaise: 450000, color: "#ec4899", percent: 10 },
  { name: "Entertainment", amountPaise: 380000, color: "#8b5cf6", percent: 9 },
  { name: "Healthcare", amountPaise: 215600, color: "#14b8a6", percent: 5 },
  { name: "Others", amountPaise: 298000, color: "#64748b", percent: 7 },
];

export const needsWantsInvestments = [
  { label: "Needs", value: 58, amountPaise: 2485648, color: "#2563eb" },
  { label: "Wants", value: 27, amountPaise: 1157112, color: "#7c3aed" },
  { label: "Investments", value: 15, amountPaise: 642840, color: "#059669" },
];

export const paymentMethodBreakdown = [
  { name: "UPI", percent: 42, amountPaise: 1799952 },
  { name: "Debit Card", percent: 28, amountPaise: 1199968 },
  { name: "Cash", percent: 18, amountPaise: 771408 },
  { name: "Credit Card", percent: 12, amountPaise: 514272 },
];

export const spendingTrend = [
  { day: "Mon", amount: 4200 },
  { day: "Tue", amount: 3100 },
  { day: "Wed", amount: 5800 },
  { day: "Thu", amount: 2400 },
  { day: "Fri", amount: 7200 },
  { day: "Sat", amount: 9100 },
  { day: "Sun", amount: 4800 },
];

export const monthlyComparison = [
  { month: "Jul", income: 68, expense: 52 },
  { month: "Aug", income: 70, expense: 48 },
  { month: "Sep", income: 69, expense: 55 },
  { month: "Oct", income: 71, expense: 50 },
  { month: "Nov", income: 70, expense: 47 },
  { month: "Dec", income: 72, expense: 43 },
];

export const recentTransactions = [
  {
    id: "1",
    title: "Swiggy Lunch",
    category: "Food",
    type: "EXPENSE" as const,
    amountPaise: 32000,
    paymentMethod: "UPI",
    date: "2026-12-20T13:20:00",
    classification: "WANT" as Classification,
  },
  {
    id: "2",
    title: "December Salary",
    category: "Salary",
    type: "INCOME" as const,
    amountPaise: 7200000,
    paymentMethod: "Bank Transfer",
    date: "2026-12-01T09:00:00",
    classification: "NEED" as Classification,
  },
  {
    id: "3",
    title: "Metro Commute",
    category: "Transport",
    type: "EXPENSE" as const,
    amountPaise: 4000,
    paymentMethod: "UPI",
    date: "2026-12-20T08:45:00",
    classification: "NEED" as Classification,
  },
  {
    id: "4",
    title: "SIP — Index Fund",
    category: "Investments",
    type: "INVESTMENT" as const,
    amountPaise: 500000,
    paymentMethod: "Bank Transfer",
    date: "2026-12-10T10:00:00",
    classification: "INVESTMENT" as Classification,
  },
  {
    id: "5",
    title: "Electricity Bill",
    category: "Utilities",
    type: "EXPENSE" as const,
    amountPaise: 185000,
    paymentMethod: "UPI",
    date: "2026-12-18T19:30:00",
    classification: "NEED" as Classification,
  },
];

export const allTransactions = [
  ...recentTransactions,
  {
    id: "6",
    title: "Winter Jacket",
    category: "Shopping",
    type: "EXPENSE" as const,
    amountPaise: 250000,
    paymentMethod: "Credit Card",
    date: "2026-12-15T16:00:00",
    classification: "WANT" as Classification,
  },
  {
    id: "7",
    title: "Freelance Project",
    category: "Freelancing",
    type: "INCOME" as const,
    amountPaise: 1500000,
    paymentMethod: "UPI",
    date: "2026-12-08T14:00:00",
    classification: "NEED" as Classification,
  },
  {
    id: "8",
    title: "Groceries — BigBasket",
    category: "Food",
    type: "EXPENSE" as const,
    amountPaise: 124500,
    paymentMethod: "Debit Card",
    date: "2026-12-12T11:00:00",
    classification: "NEED" as Classification,
  },
];

export const categories = [
  {
    id: "c1",
    name: "Food",
    icon: "🍽️",
    color: "#3b82f6",
    budgetPaise: 1500000,
    spentPaise: 842000,
    subcategories: ["Groceries", "Dining", "Fast food"],
  },
  {
    id: "c2",
    name: "Housing",
    icon: "🏠",
    color: "#6366f1",
    budgetPaise: 1500000,
    spentPaise: 1200000,
    subcategories: ["Rent", "Maintenance"],
  },
  {
    id: "c3",
    name: "Transportation",
    icon: "🚌",
    color: "#22c55e",
    budgetPaise: 800000,
    spentPaise: 320000,
    subcategories: ["Metro", "Cab", "Fuel"],
  },
  {
    id: "c4",
    name: "Shopping",
    icon: "🛍️",
    color: "#f59e0b",
    budgetPaise: 600000,
    spentPaise: 580000,
    subcategories: ["Clothing", "Electronics"],
  },
];

export const paymentMethods = [
  { id: "p1", name: "Cash", icon: "💵", usagePercent: 18 },
  { id: "p2", name: "UPI", icon: "📱", usagePercent: 42 },
  { id: "p3", name: "Debit Card", icon: "💳", usagePercent: 28 },
  { id: "p4", name: "Credit Card", icon: "🏦", usagePercent: 12 },
];

export const monthlyBudget = {
  salaryPaise: 7000000,
  allocations: [
    { label: "Needs", targetPaise: 3000000, spentPaise: 2485648, color: "#2563eb" },
    { label: "Wants", targetPaise: 1500000, spentPaise: 1157112, color: "#7c3aed" },
    { label: "Investments", targetPaise: 1000000, spentPaise: 1000000, color: "#059669" },
    { label: "Savings", targetPaise: 1500000, spentPaise: 642840, color: "#0ea5e9" },
  ],
};

export const bills = [
  {
    id: "b1",
    name: "Electricity",
    amountPaise: 185000,
    dueDate: "2026-12-25",
    frequency: "Monthly",
    status: "UPCOMING" as const,
    category: "Utilities",
  },
  {
    id: "b2",
    name: "Internet (JioFiber)",
    amountPaise: 99900,
    dueDate: "2026-12-22",
    frequency: "Monthly",
    status: "DUE" as const,
    category: "Utilities",
  },
  {
    id: "b3",
    name: "Rent",
    amountPaise: 1200000,
    dueDate: "2026-12-01",
    frequency: "Monthly",
    status: "PAID" as const,
    category: "Housing",
  },
  {
    id: "b4",
    name: "Mobile Recharge",
    amountPaise: 29900,
    dueDate: "2026-12-28",
    frequency: "Monthly",
    status: "UPCOMING" as const,
    category: "Utilities",
  },
];

export const emis = [
  {
    id: "e1",
    name: "Home Loan",
    lender: "HDFC Bank",
    monthlyEmiPaise: 2850000,
    outstandingPaise: 125000000,
    nextDue: "2026-12-28",
    paidInstallments: 24,
    totalInstallments: 180,
    interestRate: 8.4,
  },
  {
    id: "e2",
    name: "Personal Loan",
    lender: "Bajaj Finance",
    monthlyEmiPaise: 1250000,
    outstandingPaise: 42000000,
    nextDue: "2026-12-15",
    paidInstallments: 8,
    totalInstallments: 36,
    interestRate: 12.5,
  },
];

export const debts = [
  {
    id: "d1",
    person: "Karan",
    originalPaise: 5000000,
    paidPaise: 2000000,
    remainingPaise: 3000000,
    monthlyInstallmentPaise: 1000000,
    notes: "₹10k every month until cleared",
  },
  {
    id: "d2",
    person: "Rahul (friend)",
    originalPaise: 800000,
    paidPaise: 800000,
    remainingPaise: 0,
    monthlyInstallmentPaise: 0,
    notes: "Fully repaid",
  },
];

export const wishlist = [
  {
    id: "w1",
    name: "Winter Jacket",
    pricePaise: 250000,
    priority: "High",
    status: "SAVING" as const,
    plannedDate: "2026-01-15",
    category: "Shopping",
  },
  {
    id: "w2",
    name: "Running Shoes",
    pricePaise: 200000,
    priority: "Medium",
    status: "PLANNED" as const,
    plannedDate: "2026-02-01",
    category: "Shopping",
  },
  {
    id: "w3",
    name: "Noise-Cancelling Headphones",
    pricePaise: 300000,
    priority: "Low",
    status: "PLANNED" as const,
    plannedDate: "2026-03-10",
    category: "Electronics",
  },
];

export const savingsGoals = [
  {
    id: "s1",
    name: "Emergency Fund",
    targetPaise: 30000000,
    currentPaise: 18600000,
    targetDate: "2027-06-01",
    status: "ACTIVE" as const,
  },
  {
    id: "s2",
    name: "Goa Vacation",
    targetPaise: 8000000,
    currentPaise: 3200000,
    targetDate: "2026-12-01",
    status: "ACTIVE" as const,
  },
  {
    id: "s3",
    name: "New Laptop",
    targetPaise: 12000000,
    currentPaise: 12000000,
    targetDate: "2026-08-01",
    status: "COMPLETED" as const,
  },
];

export const bubbleCategories = [
  { name: "Groceries", percent: 28, amountPaise: 604360, size: 96 },
  { name: "Sport", percent: 18, amountPaise: 388320, size: 72 },
  { name: "Travel", percent: 14, amountPaise: 302080, size: 64 },
  { name: "Dining", percent: 12, amountPaise: 258960, size: 58 },
  { name: "Health", percent: 10, amountPaise: 215800, size: 52 },
  { name: "Other", percent: 18, amountPaise: 388320, size: 68 },
];