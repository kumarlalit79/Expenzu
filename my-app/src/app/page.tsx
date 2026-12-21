import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="expenzu-gradient relative flex min-h-dvh flex-col">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.12),transparent_45%)]" />
      <main className="relative mx-auto flex w-full max-w-lg flex-1 flex-col justify-end px-5 pb-12 pt-[calc(2rem+var(--safe-top))]">
        <p className="text-sm font-medium uppercase tracking-[0.25em] text-white/60">
          Expenzu
        </p>
        <h1 className="mt-3 max-w-sm text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl">
          Modern tools for modern finance
        </h1>
        <p className="mt-4 max-w-md text-base text-white/75">
          Track income, expenses, EMIs, debts, and savings — with categories you
          control. Built for everyday money management in INR.
        </p>
        <div className="mt-8 flex items-center gap-3">
          <Link
            href="/login"
            className="inline-flex flex-1 items-center justify-center rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-slate-900 transition hover:bg-white/90"
          >
            Get started
          </Link>
          <Link
            href="/login"
            className="flex size-12 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white"
            aria-label="Sign in"
          >
            <ArrowRight className="size-5" />
          </Link>
        </div>
        <p className="mt-6 text-center text-xs text-white/50">
          Sign in with your mobile number to track real data.
        </p>
      </main>
    </div>
  );
}