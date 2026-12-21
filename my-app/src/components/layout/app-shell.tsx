import type { ReactNode } from "react";
import { BottomNav } from "@/components/layout/bottom-nav";
import { SidebarNav } from "@/components/layout/sidebar-nav";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="expenzu-gradient flex min-h-dvh flex-col">
      <div className="mx-auto flex min-h-dvh w-full max-w-7xl flex-1">
        <SidebarNav />
        <div className="flex min-h-dvh min-w-0 flex-1 flex-col">
          <main className="mx-auto w-full max-w-lg flex-1 px-4 pb-28 pt-2 sm:px-5 lg:max-w-3xl lg:pb-8 lg:pt-6">
            {children}
          </main>
        </div>
      </div>
      <BottomNav />
    </div>
  );
}