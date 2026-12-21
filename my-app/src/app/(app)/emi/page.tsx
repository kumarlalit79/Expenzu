import { AppHeader } from "@/components/layout/app-header";
import { ContentSheet } from "@/components/layout/content-sheet";
import { MvpPlaceholder } from "@/components/ui/mvp-placeholder";

export default function EmiPage() {
  return (
    <>
      <AppHeader title="EMI" subtitle="Loans & installments" light showBack backHref="/more" />
      <ContentSheet>
        <MvpPlaceholder title="EMI management" />
      </ContentSheet>
    </>
  );
}