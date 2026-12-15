import { db } from "@/lib/db";
import { requireUser } from "@/lib/session";
import { cardSelect } from "@/lib/catalog";
import { ProductGrid } from "@/components/product/product-card";
import { ButtonLink } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/misc";

export const metadata = { title: "Wishlist" };

export default async function WishlistPage() {
  const user = await requireUser("/account/wishlist");
  const items = await db.wishlistItem.findMany({
    where: { userId: user.id, product: { active: true } },
    orderBy: { createdAt: "desc" },
    include: { product: { select: cardSelect } },
  });
  return (
    <section className="space-y-6">
      <h2 className="text-[17px] font-light">Wishlist</h2>
      {items.length ? (
        <ProductGrid products={items.map((i) => i.product)} />
      ) : (
        <EmptyState
          title="Nothing saved yet."
          body="Tap “Save to wishlist” on any product to keep it here."
          action={<ButtonLink href="/shop" glyph>Explore equipment</ButtonLink>}
        />
      )}
    </section>
  );
}
