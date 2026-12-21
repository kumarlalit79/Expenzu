import { AppHeader } from "@/components/layout/app-header";
import { ContentSheet } from "@/components/layout/content-sheet";
import { MvpPlaceholder } from "@/components/ui/mvp-placeholder";

export default function SavingsPage() {
  return (
    <>
      <AppHeader title="Savings" subtitle="Goals & progress" light showBack backHref="/more" />
      <ContentSheet>
        <MvpPlaceholder title="Savings goals" />
      </ContentSheet>
    </>
  );
}