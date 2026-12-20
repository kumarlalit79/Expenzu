import Link from "next/link";
import { GlassCard } from "@/components/ui/glass-card";

export default function RegisterPage() {
  return (
    <div className="expenzu-gradient flex min-h-dvh flex-col px-5 pb-10 pt-[calc(2rem+var(--safe-top))]">
      <div className="mx-auto w-full max-w-md flex-1">
        <p className="text-sm uppercase tracking-[0.2em] text-white/60">Expenzu</p>
        <h1 className="mt-2 text-3xl font-bold text-white">Create account</h1>
        <p className="mt-2 text-white/70">Start with defaults, customize later</p>

        <GlassCard variant="glass-strong" className="mt-8 space-y-4 p-5">
          <label className="block">
            <span className="text-xs font-medium text-white/70">Name</span>
            <input
              className="mt-1.5 w-full rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-white outline-none"
              placeholder="Your name"
            />
          </label>
          <label className="block">
            <span className="text-xs font-medium text-white/70">Email</span>
            <input
              className="mt-1.5 w-full rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-white outline-none"
              placeholder="you@email.com"
            />
          </label>
          <label className="block">
            <span className="text-xs font-medium text-white/70">Username</span>
            <input
              className="mt-1.5 w-full rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-white outline-none"
              placeholder="username"
            />
          </label>
          <label className="block">
            <span className="text-xs font-medium text-white/70">Password</span>
            <input
              type="password"
              className="mt-1.5 w-full rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-white outline-none"
              placeholder="••••••••"
            />
          </label>
          <Link
            href="/dashboard"
            className="block w-full rounded-2xl bg-white py-3.5 text-center text-sm font-semibold text-slate-900"
          >
            Create & open dashboard
          </Link>
        </GlassCard>

        <p className="mt-6 text-center text-sm text-white/70">
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-white underline-offset-2 hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}