"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { GlassCard } from "@/components/ui/glass-card";
import { PasswordField } from "@/components/ui/password-field";
import { api, ApiError } from "@/lib/api-client";

const authInput =
  "mt-1.5 w-full rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-white outline-none placeholder:text-white/40";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await api("/api/auth/register", {
        method: "POST",
        json: { mobile, password, name },
      });
      router.replace("/dashboard");
      router.refresh();
    } catch (err) {
      setError(
        err instanceof ApiError ? err.message : "Could not register",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="expenzu-gradient flex min-h-dvh flex-col px-5 pb-10 pt-[calc(2rem+var(--safe-top))]">
      <div className="mx-auto w-full max-w-md flex-1">
        <p className="text-sm uppercase tracking-[0.2em] text-white/60">Expenzu</p>
        <h1 className="mt-2 text-3xl font-bold text-white">Create account</h1>
        <p className="mt-2 text-white/70">Start with defaults, customize later</p>

        <GlassCard variant="glass-strong" className="mt-8 p-5">
          <form onSubmit={onSubmit} className="space-y-4">
            <label className="block">
              <span className="text-xs font-medium text-white/70">Name</span>
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={authInput}
                placeholder="Your name"
              />
            </label>
            <label className="block">
              <span className="text-xs font-medium text-white/70">Mobile</span>
              <input
                required
                inputMode="tel"
                autoComplete="tel"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                className={authInput}
                placeholder="9876543210"
              />
            </label>
            <label className="block">
              <span className="text-xs font-medium text-white/70">Password</span>
              <PasswordField
                required
                minLength={8}
                autoComplete="new-password"
                value={password}
                onChange={setPassword}
                placeholder="At least 8 characters"
                className="mt-1.5"
                inputClassName={authInput}
              />
            </label>
            {error ? <p className="text-sm text-red-300">{error}</p> : null}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-2xl bg-white py-3.5 text-center text-sm font-semibold text-slate-900 disabled:opacity-70"
            >
              {loading ? "Creating…" : "Create account"}
            </button>
          </form>
        </GlassCard>

        <p className="mt-6 text-center text-sm text-white/70">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-semibold text-white underline-offset-2 hover:underline"
          >
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}