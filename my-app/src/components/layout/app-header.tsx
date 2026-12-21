"use client";

import { Bell, ChevronLeft } from "lucide-react";
import Link from "next/link";
import { useUser } from "@/components/providers/user-provider";
import { cn } from "@/lib/cn";

type AppHeaderProps = {
  title?: string;
  subtitle?: string;
  showBack?: boolean;
  backHref?: string;
  light?: boolean;
  showGreeting?: boolean;
  className?: string;
};

export function AppHeader({
  title,
  subtitle,
  showBack,
  backHref = "/dashboard",
  light = false,
  showGreeting = false,
  className,
}: AppHeaderProps) {
  const { user, initials } = useUser();
  const displayName =
    user?.name?.trim() ||
    (user?.mobile ? `+91 ${user.mobile}` : "Your account");

  return (
    <header
      className={cn(
        "flex items-start justify-between gap-3 pt-[calc(0.75rem+var(--safe-top))]",
        className,
      )}
    >
      <div className="flex min-w-0 items-center gap-3">
        {showBack ? (
          <Link
            href={backHref}
            className={cn(
              "flex size-10 shrink-0 items-center justify-center rounded-full border",
              light
                ? "border-white/25 bg-white/10 text-white"
                : "border-slate-200 bg-white text-slate-900",
            )}
            aria-label="Go back"
          >
            <ChevronLeft className="size-5" />
          </Link>
        ) : (
          <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-sky-400 to-blue-700 text-sm font-semibold text-white shadow-lg">
            {initials}
          </div>
        )}
        <div className="min-w-0">
          {!showBack && showGreeting ? (
            <p
              className={cn(
                "text-sm",
                light ? "text-white/75" : "text-slate-500",
              )}
            >
              Welcome back
            </p>
          ) : null}
          <h1
            className={cn(
              "truncate text-xl font-semibold tracking-tight sm:text-2xl",
              light ? "text-white" : "text-slate-900",
            )}
          >
            {title ?? displayName.split(" ")[0]}
          </h1>
          {subtitle ? (
            <p
              className={cn(
                "truncate text-sm",
                light ? "text-white/70" : "text-slate-500",
              )}
            >
              {subtitle}
            </p>
          ) : null}
        </div>
      </div>
      <button
        type="button"
        className={cn(
          "flex size-11 shrink-0 items-center justify-center rounded-full border",
          light
            ? "border-white/25 bg-white/10 text-white"
            : "border-slate-200 bg-white text-slate-900",
        )}
        aria-label="Notifications"
      >
        <Bell className="size-5" />
      </button>
    </header>
  );
}