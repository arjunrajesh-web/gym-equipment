import { db } from "@/lib/db";
import { getCategories } from "@/lib/catalog";
import {
  V3CategoryPanel,
  V3Collections,
  V3Faq,
  V3Featured,
  V3Hero,
  V3Machines,
  V3Marquee,
  V3Services,
  V3Testimonials,
  type V3Collection,
} from "@/components/home/v3-sections";
import type { V3Machine } from "@/components/home/v3-interactive";

export const dynamic = "force-dynamic";


const collectionDefs: (Omit<V3Collection, "product"> & { category: string })[] = [
  {
    title: "Cardio",
    body: "Treadmills and ellipticals with smooth decks, quiet motors and programmes for every pace, from a daily walk to interval training.",
    href: "/shop?focus=cardio",
    tone: "white",
    category: "treadmills",
  },
  {
    title: "Cycling",
    body: "Indoor cycles with heavy flywheels and precise magnetic resistance, built for high-intensity rides at home or in the studio.",
    href: "/category/indoor-cycles",
    tone: "black",
    category: "indoor-cycles",
  },
  {
    title: "Strength",
    body: "Multi-gyms and functional trainers with selectorised stacks: full-body training in a single footprint.",
    href: "/shop?focus=strength",
    tone: "red",
    category: "multi-gyms",
  },
  {
    title: "Free weights",
    body: "Benches, racks and lifting stations made for heavy, everyday use, ready for barbells, dumbbells and plates.",
    href: "/category/benches-racks",
    tone: "white",
    category: "benches-racks",
  },
];

export default async function HomeV3() {
  const [categories, products, feature, rating, reviews] = await Promise.all([
    getCategories(),
    db.product.findMany({
      where: { active: true },
      orderBy: [{ popularity: "desc" }],
      select: {
        slug: true,
        name: true,
        modelCode: true,
        isNew: true,
        category: { select: { slug: true } },
        images: { orderBy: { position: "asc" }, take: 1, select: { url: true, alt: true } },
      },
    }),
    db.product.findUnique({
      where: { modelCode: "MSX-3000" },
      select: { slug: true, name: true, modelCode: true, tagline: true, images: { orderBy: { position: "asc" }, take: 1, select: { url: true, alt: true } } },
    }),
    db.review.aggregate({ _avg: { rating: true }, _count: true }),
    db.review.findMany({
      where: { rating: 5 },
      orderBy: { createdAt: "desc" },
      take: 3,
      select: {
        id: true,
        author: true,
        location: true,
        rating: true,
        title: true,
        body: true,
        product: { select: { name: true, slug: true, images: { orderBy: { position: "asc" }, take: 1, select: { url: true, alt: true } } } },
      },
    }),
  ]);

  const machines: V3Machine[] = products.map((p) => ({
    slug: p.slug,
    name: p.name,
    modelCode: p.modelCode,
    isNew: p.isNew,
    categorySlug: p.category.slug,
    image: p.images[0] ?? null,
  }));

  const collections: V3Collection[] = collectionDefs.map(({ category, ...def }) => {
    const top = machines.find((m) => m.categorySlug === category);
    return { ...def, product: top ? { name: top.name, modelCode: top.modelCode, image: top.image } : null };
  });

  const tabs = categories.filter((c) => c._count.products > 0).map((c) => ({ slug: c.slug, name: c.name }));

  return (
    // The home page keeps the dark base theme; its sections set their own white/black/red.
    <div className="theme-dark flex flex-1 flex-col bg-canvas text-ink">
      <V3Hero />
      <V3CategoryPanel categories={categories} />
      <V3Marquee words={[...categories.map((c) => c.name), "Free gym planning", "Delivery & installation"]} />
      <V3Services />
      <V3Collections collections={collections} />
      <V3Machines machines={machines} tabs={tabs} />
      {feature && (
        <V3Featured
          product={{ slug: feature.slug, name: feature.name, modelCode: feature.modelCode, tagline: feature.tagline, image: feature.images[0] ?? null }}
        />
      )}
      <V3Testimonials
        reviews={reviews.map(({ product: { images, ...product }, ...r }) => ({ ...r, product: { ...product, image: images[0] ?? null } }))}
        average={rating._avg.rating ?? 0}
        count={rating._count}
      />
      <V3Faq />
    </div>
  );
}
