"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { AppHeader } from "@/components/layout/app-header";
import { ContentSheet } from "@/components/layout/content-sheet";
import { useUser } from "@/components/providers/user-provider";
import { api } from "@/lib/api-client";
import type { PaymentMethodItem } from "@/types/finance";
import { SkeletonSettingsPage } from "@/components/ui/skeleton";

export default function SettingsPage() {
  const { user, refresh, loading: userLoading } = useUser();
  const router = useRouter();
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethodItem[]>([]);
  const [loadingPm, setLoadingPm] = useState(true);

  useEffect(() => {
    void api<{ items: PaymentMethodItem[] }>("/api/payment-methods")
      .then((r) => setPaymentMethods(r.items))
      .finally(() => setLoadingPm(false));
  }, []);

  async function logout() {
    await api("/api/auth/logout", { method: "POST" });
    await refresh();
    router.replace("/login");
  }

  const prefs = [
    { label: "Currency", value: "INR (₹)" },
    { label: "Date format", value: "DD/MM/YYYY" },
    { label: "Theme", value: "System" },
  ];

  return (
    <>
      <AppHeader title="Settings" subtitle="Profile & preferences" light showBack backHref="/more" />
      <ContentSheet className="space-y-5">
        {userLoading || loadingPm ? (
          <SkeletonSettingsPage />
        ) : (
          <>
        <section className="rounded-3xl border border-slate-200 bg-white p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Profile
          </p>
          <p className="mt-2 text-lg font-semibold text-slate-900">
            {user?.name || "Expenzu user"}
          </p>
          <p className="text-sm text-slate-600">
            {user?.mobile ? `+91 ${user.mobile}` : ""}
          </p>
        </section>

        <section>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
            Preferences
          </p>
          <ul className="divide-y divide-slate-200 overflow-hidden rounded-3xl border border-slate-200 bg-white">
            {prefs.map((pref) => (
              <li key={pref.label} className="flex items-center justify-between px-4 py-3 text-sm">
                <span className="text-slate-600">{pref.label}</span>
                <span className="font-medium text-slate-900">{pref.value}</span>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
            Payment methods
          </p>
          <ul className="grid gap-2 sm:grid-cols-2">
            {paymentMethods.map((pm) => (
              <li
                key={pm.id}
                className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3"
              >
                <span className="font-medium text-slate-900">{pm.name}</span>
                <span className="text-xs text-slate-500">{pm.usagePercent}% usage</span>
              </li>
            ))}
          </ul>
        </section>

        <div className="grid gap-2">
          <button
            type="button"
            onClick={() => void logout()}
            className="rounded-2xl border border-slate-200 bg-white py-3 text-sm font-semibold text-slate-800"
          >
            Sign out
          </button>
        </div>
          </>
        )}
      </ContentSheet>
    </>
  );
}