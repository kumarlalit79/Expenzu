import Link from "next/link";
import { AppHeader } from "@/components/layout/app-header";
import { ContentSheet } from "@/components/layout/content-sheet";
import { secondaryNav } from "@/config/navigation";
import { ChevronRight } from "lucide-react";

export default function MorePage() {
  return (
    <>
      <AppHeader title="More" subtitle="All finance modules" light />
      <ContentSheet>
        <ul className="divide-y divide-slate-200 overflow-hidden rounded-3xl border border-slate-200 bg-white">
          {secondaryNav.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="flex items-center gap-3 px-4 py-3.5 transition hover:bg-slate-50"
                >
                  <span className="flex size-10 items-center justify-center rounded-2xl bg-slate-100 text-slate-700">
                    <Icon className="size-5" strokeWidth={1.75} />
                  </span>
                  <span className="flex-1 font-medium text-slate-900">{item.label}</span>
                  <ChevronRight className="size-4 text-slate-400" />
                </Link>
              </li>
            );
          })}
        </ul>
      </ContentSheet>
    </>
  );
}