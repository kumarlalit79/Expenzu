"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { primaryNav } from "@/config/navigation";
import { cn } from "@/lib/cn";

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-50 mx-auto max-w-lg px-4 pb-[calc(0.75rem+var(--safe-bottom))] lg:hidden"
      aria-label="Primary"
    >
      <div className="flex items-center justify-between rounded-[2rem] bg-slate-950/95 px-2 py-2 shadow-2xl shadow-slate-950/40 ring-1 ring-white/10 backdrop-blur-xl">
        {primaryNav.map((item) => {
          const active =
            pathname === item.href || pathname.startsWith(`${item.href}/`);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex min-w-0 flex-1 flex-col items-center gap-1 rounded-2xl px-2 py-2 text-[10px] font-medium transition-colors",
                active ? "text-white" : "text-white/45",
              )}
            >
              <span
                className={cn(
                  "flex size-9 items-center justify-center rounded-xl transition-colors",
                  active ? "bg-white/15" : "bg-transparent",
                )}
              >
                <Icon className="size-[18px]" strokeWidth={1.75} />
              </span>
              <span className="truncate">{item.shortLabel ?? item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}