import { AppHeader } from "@/components/layout/app-header";
import { ContentSheet } from "@/components/layout/content-sheet";
import { MvpPlaceholder } from "@/components/ui/mvp-placeholder";

export default function WishlistPage() {
  return (
    <>
      <AppHeader title="Wishlist" subtitle="Planned purchases" light showBack backHref="/more" />
      <ContentSheet>
        <MvpPlaceholder title="Wishlist & future purchases" />
      </ContentSheet>
    </>
  );
}