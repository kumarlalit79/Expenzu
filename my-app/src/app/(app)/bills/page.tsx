import { AppHeader } from "@/components/layout/app-header";
import { ContentSheet } from "@/components/layout/content-sheet";
import { MvpPlaceholder } from "@/components/ui/mvp-placeholder";

export default function BillsPage() {
  return (
    <>
      <AppHeader title="Bills" subtitle="Recurring payments" light showBack backHref="/more" />
      <ContentSheet>
        <MvpPlaceholder title="Bills & reminders" />
      </ContentSheet>
    </>
  );
}