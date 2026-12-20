"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { primaryNav, secondaryNav } from "@/config/navigation";
import { cn } from "@/lib/cn";

export function SidebarNav() {
  const pathname = usePathname();

  const linkClass = (href: string) => {
    const active = pathname === href || pathname.startsWith(`${href}/`);
    return cn(
      "flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-medium transition-colors",
      active
        ? "bg-white/15 text-white"
        : "text-white/65 hover:bg-white/8 hover:text-white",
    );
  };

  return (
    <aside className="hidden lg:flex lg:w-72 lg:flex-col lg:border-r lg:border-white/10 lg:px-5 lg:py-8">
      <div className="mb-10">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/50">
          Expenzu
        </p>
        <p className="mt-1 text-2xl font-bold tracking-tight text-white">
          Your Money
        </p>
      </div>
      <nav className="space-y-1" aria-label="Main">
        {primaryNav.map((item) => {
          const Icon = item.icon;
          return (
            <Link key={item.href} href={item.href} className={linkClass(item.href)}>
              <Icon className="size-5" strokeWidth={1.75} />
              {item.label}
            </Link>
          );
        })}
      </nav>
      <p className="mb-2 mt-8 px-3 text-xs font-semibold uppercase tracking-wider text-white/40">
        Finance
      </p>
      <nav className="space-y-1 overflow-y-auto" aria-label="Finance">
        {secondaryNav.map((item) => {
          const Icon = item.icon;
          return (
            <Link key={item.href} href={item.href} className={linkClass(item.href)}>
              <Icon className="size-5" strokeWidth={1.75} />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}