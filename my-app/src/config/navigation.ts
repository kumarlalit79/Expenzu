import type { LucideIcon } from "lucide-react";
import {
  LayoutDashboard,
  ArrowLeftRight,
  PieChart,
  Receipt,
  Target,
  Wallet,
  Settings,
  CreditCard,
  Landmark,
  Heart,
  PiggyBank,
  Tags,
} from "lucide-react";

export type NavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
  shortLabel?: string;
};

export const primaryNav: NavItem[] = [
  { href: "/dashboard", label: "Dashboard", shortLabel: "Home", icon: LayoutDashboard },
  { href: "/transactions", label: "Transactions", shortLabel: "History", icon: ArrowLeftRight },
  { href: "/analytics", label: "Analytics", shortLabel: "Stats", icon: PieChart },
  { href: "/budget", label: "Budget", shortLabel: "Budget", icon: Wallet },
  { href: "/more", label: "More", shortLabel: "More", icon: Settings },
];

export const secondaryNav: NavItem[] = [
  { href: "/income", label: "Income", icon: Landmark },
  { href: "/categories", label: "Categories", icon: Tags },
  { href: "/bills", label: "Bills", icon: Receipt },
  { href: "/emi", label: "EMI & Loans", icon: CreditCard },
  { href: "/debts", label: "Debts", icon: Heart },
  { href: "/wishlist", label: "Wishlist", icon: Target },
  { href: "/savings", label: "Savings Goals", icon: PiggyBank },
  { href: "/reports", label: "Reports", icon: PieChart },
  { href: "/settings", label: "Settings", icon: Settings },
];