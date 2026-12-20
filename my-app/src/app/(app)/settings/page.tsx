import { AppHeader } from "@/components/layout/app-header";
import { ContentSheet } from "@/components/layout/content-sheet";
import { dummyUser, paymentMethods } from "@/data/dummy";

const prefs = [
  { label: "Currency", value: "INR (₹)" },
  { label: "Date format", value: "DD MMM YYYY" },
  { label: "Theme", value: "System (reference UI uses deep blue)" },
  { label: "Default dashboard month", value: "Current month" },
];

export default function SettingsPage() {
  return (
    <>
      <AppHeader title="Settings" subtitle="Profile & preferences" light showBack backHref="/more" />
      <ContentSheet className="space-y-5">
        <section className="rounded-3xl border border-slate-200 bg-white p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Profile
          </p>
          <p className="mt-2 text-lg font-semibold text-slate-900">{dummyUser.name}</p>
          <p className="text-sm text-slate-600">@{dummyUser.username}</p>
          <p className="text-sm text-slate-600">{dummyUser.email}</p>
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
                <span className="font-medium text-slate-900">
                  {pm.icon} {pm.name}
                </span>
                <span className="text-xs text-slate-500">{pm.usagePercent}% usage</span>
              </li>
            ))}
          </ul>
        </section>

        <div className="grid gap-2">
          <button
            type="button"
            className="rounded-2xl border border-slate-200 bg-white py-3 text-sm font-semibold text-slate-800"
          >
            Export data (CSV)
          </button>
          <button
            type="button"
            className="rounded-2xl bg-red-50 py-3 text-sm font-semibold text-red-700"
          >
            Delete account
          </button>
        </div>
      </ContentSheet>
    </>
  );
}