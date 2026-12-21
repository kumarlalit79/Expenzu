import { AppShell } from "@/components/layout/app-shell";
import { UserProvider } from "@/components/providers/user-provider";

export default function AppLayout({ children }: LayoutProps<"/">) {
  return (
    <UserProvider>
      <AppShell>{children}</AppShell>
    </UserProvider>
  );
}