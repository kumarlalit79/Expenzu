import { Types } from "mongoose";
import Category from "../models/Category";
import PaymentMethod from "../models/PaymentMethod";
import Settings from "../models/Settings";

const DEFAULT_CATEGORIES: {
  name: string;
  icon: string;
  color: string;
  subs: string[];
}[] = [
  {
    name: "Food",
    icon: "utensils",
    color: "#f97316",
    subs: ["Groceries", "Eating out", "Snacks"],
  },
  {
    name: "Housing",
    icon: "home",
    color: "#0ea5e9",
    subs: ["Rent", "Maintenance"],
  },
  {
    name: "Transport",
    icon: "bus",
    color: "#8b5cf6",
    subs: ["Commute", "Fuel"],
  },
  {
    name: "Utilities",
    icon: "zap",
    color: "#eab308",
    subs: ["Electricity", "Gas", "Internet", "Mobile"],
  },
  {
    name: "Shopping",
    icon: "shopping-bag",
    color: "#ec4899",
    subs: ["Clothing", "Electronics"],
  },
  { name: "Health", icon: "heart-pulse", color: "#ef4444", subs: [] },
  { name: "Entertainment", icon: "film", color: "#14b8a6", subs: [] },
  { name: "Others", icon: "tag", color: "#64748b", subs: [] },
];
const DEFAULT_PAYMENT_METHODS = [
  "Cash",
  "UPI",
  "Debit Card",
  "Credit Card",
  "Bank Transfer",
];
const DEFAULT_CLASSIFICATIONS = [
  { key: "NEED", label: "Need", color: "#22c55e" },
  { key: "WANT", label: "Want", color: "#f59e0b" },
  { key: "INVESTMENT", label: "Investment", color: "#6366f1" },
  { key: "SAVINGS", label: "Savings", color: "#0ea5e9" },
];

export async function seedDefaultsForUser(userId: Types.ObjectId) {
  for (const [i, c] of DEFAULT_CATEGORIES.entries()) {
    const parent = await Category.create({
      userId,
      name: c.name,
      icon: c.icon,
      color: c.color,
      sortOrder: i,
      kind: "EXPENSE",
    });
    if (c.subs.length) {
      await Category.insertMany(
        c.subs.map((name, j) => ({
          userId,
          name,
          parentId: parent._id,
          color: c.color,
          sortOrder: j,
        })),
      );
    }
  }
  await Category.insertMany([
    {
      userId,
      name: "Salary",
      icon: "banknote",
      color: "#16a34a",
      kind: "INCOME",
      sortOrder: 0,
    },
    {
      userId,
      name: "Freelance",
      icon: "briefcase",
      color: "#059669",
      kind: "INCOME",
      sortOrder: 1,
    },
  ]);
  await PaymentMethod.insertMany(
    DEFAULT_PAYMENT_METHODS.map((name, sortOrder) => ({
      userId,
      name,
      sortOrder,
    })),
  );
  await Settings.create({ userId, classifications: DEFAULT_CLASSIFICATIONS });
}
