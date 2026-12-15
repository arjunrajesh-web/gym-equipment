import Link from "next/link";
import { getCategories, getFocuses, getProducts } from "@/lib/catalog";
import { Hero } from "@/components/home/hero";
import { FocusCarousel } from "@/components/home/focus-carousel";
import { CategoryTiles, ConfigureSection, SpacesGrid, ToorxSection, TrustBar } from "@/components/home/sections";
import { ProductGrid } from "@/components/product/product-card";
import { ButtonLink } from "@/components/ui/button";
import { Chip } from "@/components/product/filter-bar";
import { pickParams, withParams } from "@/lib/url";
import { Arrow } from "@/components/ui/arrow";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

// Retired home page design (V1): kept for reference, not linked anywhere and not indexed.
export const metadata: Metadata = { robots: { index: false, follow: false } };

const homeChips = [
  { value: undefined, label: "Newest" },
  { value: "popular", label: "Popular" },
  { value: "studio", label: "Commercial" },
  { value: "home", label: "Home use" },
];

export default async function HomePage({ searchParams }: PageProps<"/v1">) {
  const sp = pickParams(await searchParams, ["view"]);
  const view = sp.view;
  const [{ items, total }, focuses, categories] = await Promise.all([
    getProducts({
      limit: 8,
      sort: view === "popular" ? "popular" : "newest",
      use: view === "home" || view === "studio" ? view : undefined,
    }),
    getFocuses(),
    getCategories(),
  ]);

  return (
    // Home page designs keep the dark theme (other pages are light).
    <div className="theme-dark flex flex-1 flex-col bg-canvas text-ink">
      <Hero />

      <section id="collection" className="container-x scroll-mt-16 pt-14 pb-10 sm:pt-20">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:px-0">
            {homeChips.map((c) => (
              <Chip key={c.label} href={withParams("/v1", {}, { view: c.value }) + "#collection"} active={view === c.value}>
                {c.label}
              </Chip>
            ))}
          </div>
          <Link href="/shop" className="group/link inline-flex items-center gap-1 text-[12px] text-subtle hover:text-ink">
            {total} products · View all{" "}
            <Arrow className="transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
          </Link>
        </div>
        <ProductGrid products={items} className="lg:grid-cols-4 2xl:grid-cols-4" />
        <div className="mt-10 flex justify-center">
          <ButtonLink href="/shop" glyph size="sm">
            Load more
          </ButtonLink>
        </div>
      </section>

      <ToorxSection productCount={categories.reduce((n, c) => n + c._count.products, 0)} categoryCount={categories.length} />

      <section id="focus" className="container-x scroll-mt-20 py-24 sm:py-28">
        <FocusCarousel items={focuses} />
      </section>

      <ConfigureSection />
      <CategoryTiles categories={categories} />
      <SpacesGrid />
      <TrustBar />
    </div>
  );
}
