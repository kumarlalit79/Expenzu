import { AppHeader } from "@/components/layout/app-header";
import { ContentSheet } from "@/components/layout/content-sheet";
import { MvpPlaceholder } from "@/components/ui/mvp-placeholder";

export default function DebtsPage() {
  return (
    <>
      <AppHeader title="Debts" subtitle="People & balances" light showBack backHref="/more" />
      <ContentSheet>
        <MvpPlaceholder title="Debt tracking" />
      </ContentSheet>
    </>
  );
}