import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type SkeletonTone = "dark" | "light";

const toneClass: Record<SkeletonTone, string> = {
  dark: "skeleton-shimmer-dark",
  light: "skeleton-shimmer-light",
};

export function Skeleton({
  className,
  tone = "dark",
  style,
}: {
  className?: string;
  tone?: SkeletonTone;
  style?: CSSProperties;
}) {
  return (
    <div
      className={cn("rounded-xl", toneClass[tone], className)}
      style={style}
      aria-hidden
    />
  );
}

export function SkeletonStatGrid({ tone = "dark" }: { tone?: SkeletonTone }) {
  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {Array.from({ length: 4 }).map((_, i) => (
        <SkeletonSurface key={i} tone={tone} className="h-[4.5rem] rounded-3xl p-4">
          <Skeleton tone={tone} className="h-3 w-16" />
          <Skeleton tone={tone} className="mt-3 h-6 w-24" />
        </SkeletonSurface>
      ))}
    </div>
  );
}

function SkeletonSurface({
  children,
  className,
  tone,
}: {
  children: ReactNode;
  className?: string;
  tone: SkeletonTone;
}) {
  return (
    <div
      className={cn(
        "rounded-3xl border",
        tone === "dark"
          ? "border-white/10 bg-white/5"
          : "border-slate-200 bg-white",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function SkeletonBalanceHero() {
  return (
    <section className="space-y-5 pb-2" aria-busy aria-label="Loading dashboard">
      <div>
        <Skeleton className="h-4 w-40" />
        <Skeleton className="mt-3 h-11 w-56 max-w-full" />
        <Skeleton className="mt-3 h-7 w-44 rounded-full" />
      </div>
      <div className="relative z-10 grid grid-cols-2 gap-3">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-12 rounded-2xl" />
        ))}
      </div>
    </section>
  );
}

export function SkeletonTransactionRows({
  count = 5,
  tone = "light",
}: {
  count?: number;
  tone?: SkeletonTone;
}) {
  return (
    <ul className="space-y-2.5" aria-hidden>
      {Array.from({ length: count }).map((_, i) => (
        <li key={i}>
          <SkeletonSurface tone={tone} className="flex items-center gap-3 p-3">
            <Skeleton tone={tone} className="size-11 shrink-0 rounded-2xl" />
            <div className="min-w-0 flex-1 space-y-2">
              <Skeleton tone={tone} className="h-4 w-[60%] max-w-48" />
              <Skeleton tone={tone} className="h-3 w-[40%] max-w-32" />
            </div>
            <Skeleton tone={tone} className="h-5 w-16 shrink-0" />
          </SkeletonSurface>
        </li>
      ))}
    </ul>
  );
}

export function SkeletonChart({
  className,
  tone = "dark",
}: {
  className?: string;
  tone?: SkeletonTone;
}) {
  return <Skeleton tone={tone} className={cn("h-40 w-full rounded-2xl", className)} />;
}

export function SkeletonDashboardBody() {
  return (
    <div className="space-y-6" aria-hidden>
      <SkeletonStatGrid />
      <div className="grid gap-4 lg:grid-cols-2">
        <SkeletonSurface tone="dark" className="space-y-3 p-4">
          <Skeleton className="h-5 w-36" />
          <SkeletonChart className="h-44" />
          <div className="space-y-2">
            {Array.from({ length: 4 }).map((_, i) => (
              <SkeletonSurface
                key={i}
                tone="dark"
                className="flex justify-between p-2"
              >
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-4 w-16" />
              </SkeletonSurface>
            ))}
          </div>
        </SkeletonSurface>
        <SkeletonSurface tone="dark" className="p-4">
          <Skeleton className="h-5 w-32" />
          <SkeletonChart className="mt-3 h-44" />
        </SkeletonSurface>
      </div>
      <div>
        <div className="mb-3 flex justify-between">
          <Skeleton className="h-6 w-40" />
          <Skeleton className="h-4 w-16" />
        </div>
        <SkeletonTransactionRows count={4} tone="dark" />
      </div>
    </div>
  );
}

export function SkeletonExpenseBubbles() {
  return (
    <div
      className="flex min-h-[200px] flex-wrap items-center justify-center gap-3 py-4"
      aria-hidden
    >
      {[96, 80, 112, 64].map((size, i) => (
        <Skeleton
          key={i}
          className="rounded-full"
          style={{ width: size, height: size }}
        />
      ))}
    </div>
  );
}

export function SkeletonAnalyticsCards() {
  return (
    <div className="space-y-5" aria-hidden>
      {Array.from({ length: 3 }).map((_, i) => (
        <SkeletonSurface key={i} tone="dark" className="space-y-3 p-4">
          <Skeleton className="h-5 w-40" />
          <SkeletonChart />
          {i === 1 ? (
            <div className="space-y-3">
              {Array.from({ length: 3 }).map((_, j) => (
                <div key={j} className="space-y-2">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-2 w-full rounded-full" />
                </div>
              ))}
            </div>
          ) : null}
        </SkeletonSurface>
      ))}
      <SkeletonSurface tone="dark" className="space-y-3 p-4">
        <Skeleton className="h-5 w-40" />
        <SkeletonChart />
      </SkeletonSurface>
    </div>
  );
}

export function SkeletonBudgetPage() {
  return (
    <div className="space-y-4" aria-hidden>
      <Skeleton className="h-32 w-full rounded-3xl" />
      <SkeletonSurface tone="dark" className="space-y-3 p-5">
        <Skeleton className="h-4 w-48" />
        <Skeleton className="h-10 w-full rounded-2xl" />
      </SkeletonSurface>
      {Array.from({ length: 4 }).map((_, i) => (
        <SkeletonSurface key={i} tone="dark" className="space-y-3 p-4">
          <Skeleton className="h-5 w-28" />
          <Skeleton className="h-3 w-full max-w-xs" />
          <Skeleton className="h-9 w-full rounded-xl" />
          <Skeleton className="h-2.5 w-full rounded-full" />
        </SkeletonSurface>
      ))}
      <Skeleton className="h-12 w-full rounded-2xl" />
    </div>
  );
}

export function SkeletonCategoryCards({ count = 4 }: { count?: number }) {
  return (
    <div className="space-y-3" aria-hidden>
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonSurface key={i} tone="dark" className="flex gap-3 p-4">
          <Skeleton className="size-12 shrink-0 rounded-2xl" />
          <div className="min-w-0 flex-1 space-y-2">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-3 w-40" />
            <div className="flex gap-1.5">
              <Skeleton className="h-6 w-14 rounded-full" />
              <Skeleton className="h-6 w-16 rounded-full" />
            </div>
          </div>
        </SkeletonSurface>
      ))}
    </div>
  );
}

export function SkeletonSettingsPage() {
  return (
    <div className="space-y-5" aria-hidden>
      <SkeletonSurface tone="light" className="space-y-2 p-4">
        <Skeleton tone="light" className="h-3 w-16" />
        <Skeleton tone="light" className="h-6 w-40" />
        <Skeleton tone="light" className="h-4 w-28" />
      </SkeletonSurface>
      <div>
        <Skeleton tone="light" className="mb-2 h-3 w-24" />
        <SkeletonSurface tone="light" className="divide-y divide-slate-100">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="flex justify-between px-4 py-3">
              <Skeleton tone="light" className="h-4 w-24" />
              <Skeleton tone="light" className="h-4 w-20" />
            </div>
          ))}
        </SkeletonSurface>
      </div>
      <div className="grid gap-2 sm:grid-cols-2">
        {Array.from({ length: 2 }).map((_, i) => (
          <Skeleton key={i} tone="light" className="h-14 rounded-2xl" />
        ))}
      </div>
    </div>
  );
}