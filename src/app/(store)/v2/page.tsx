import type { Metadata } from "next";
import { db } from "@/lib/db";
import { media } from "@/config/media";
import { getCategories, getProducts } from "@/lib/catalog";
import { V2HeroSlider, type HeroSlide } from "@/components/home/v2-hero-slider";
import { V2About, V2BestSellers, V2Categories, V2Journal, V2Testimonials } from "@/components/home/v2-sections";

export const dynamic = "force-dynamic";

// Retired home page design (V2): kept for reference, not linked anywhere and not indexed.
export const metadata: Metadata = { robots: { index: false, follow: false } };

const slides: HeroSlide[] = [
  {
    image: media.craft.src,
    alt: media.craft.alt,
    eyebrow: "Built for strength",
    title: "Stronger starts",
    accent: "here.",
    text: "Toorx strength and cardio equipment for home and commercial gyms, chosen with you and installed by UNI sports.",
    primary: { href: "/shop", label: "Shop equipment" },
    secondary: { href: "/consultation", label: "Plan your gym" },
  },
  {
    image: media.hero.src,
    alt: media.hero.alt,
    eyebrow: "Cardio collection",
    title: "Every mile,",
    accent: "your way.",
    text: "Treadmills, bikes, ellipticals and rowers, from compact folding models to commercial running machines.",
    primary: { href: "/shop?focus=cardio", label: "Shop cardio" },
    secondary: { href: "/category/treadmills", label: "View treadmills" },
  },
  {
    image: media.spaces[2].src,
    alt: media.spaces[2].alt,
    eyebrow: "Commercial fit-outs",
    title: "Floors built",
    accent: "to perform.",
    text: "Gyms for hotels, clubs, offices and residences, planned, delivered and installed by our team.",
    primary: { href: "/consultation", label: "Plan a fit-out" },
    secondary: { href: "/shop?use=studio", label: "Commercial range" },
  },
];

export default async function HomeV2() {
  const [best, categories, stats, latest] = await Promise.all([
    getProducts({ limit: 4, sort: "popular" }),
    getCategories(),
    db.review.aggregate({ _avg: { rating: true }, _count: true }),
    db.review.findMany({
      where: { rating: 5 },
      orderBy: { createdAt: "desc" },
      take: 3,
      select: { id: true, author: true, location: true, rating: true, title: true, body: true, product: { select: { name: true, slug: true } } },
    }),
  ]);

  return (
    // Home page designs keep the dark theme (other pages are light).
    <div className="theme-dark flex flex-1 flex-col bg-canvas text-ink">
      <h1 className="sr-only">UNI sports, home of Toorx fitness equipment</h1>
      <V2HeroSlider slides={slides} />
      <V2BestSellers products={best.items} />
      <V2Categories categories={categories} />
      <V2About productCount={categories.reduce((n, c) => n + c._count.products, 0)} categoryCount={categories.length} />
      <V2Journal />
      <V2Testimonials average={stats._avg.rating ?? 0} count={stats._count} reviews={latest} />
    </div>
  );
}
