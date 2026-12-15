import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Heart, Ruler, ShieldCheck, Truck } from "lucide-react";
import { site } from "@/config/site";
import { db } from "@/lib/db";
import { averageRating, getProductBySlug, getRelatedProducts } from "@/lib/catalog";
import { getCurrentUser } from "@/lib/session";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";
import { toggleWishlist } from "@/app/actions/wishlist";
import { Gallery } from "@/components/product/gallery";
import { PurchasePanel } from "@/components/product/purchase-panel";
import { EnquiryForm } from "@/components/product/enquiry-form";
import { ProductGrid } from "@/components/product/product-card";
import { Badge, Price, Stars, useTypeLabel } from "@/components/ui/misc";
import { Eyebrow, SectionHeader } from "@/components/ui/typography";
import { ButtonLink } from "@/components/ui/button";
import { ToorxLogo } from "@/components/layout/logo";
import { Arrow } from "@/components/ui/arrow";

export async function generateMetadata({ params }: PageProps<"/product/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return {};
  return {
    title: `${product.brand} ${product.modelCode} · ${product.name}`,
    description: product.tagline,
    openGraph: { images: product.images.slice(0, 1).map((i) => i.url) },
  };
}

function Detail({ title, children, open }: { title: string; children: React.ReactNode; open?: boolean }) {
  return (
    <details open={open} className="group/acc border-b border-line">
      <summary className="flex cursor-pointer list-none items-center justify-between py-5 text-[14px] [&::-webkit-details-marker]:hidden">
        {title}
        <span aria-hidden className="relative size-3">
          <span className="absolute inset-x-0 top-1/2 h-px bg-ink" />
          <span className="absolute inset-y-0 left-1/2 w-px bg-ink transition-transform duration-300 group-open/acc:scale-y-0" />
        </span>
      </summary>
      <div className="pb-6 text-[13.5px] leading-relaxed text-ink-soft">{children}</div>
    </details>
  );
}

export default async function ProductPage({ params }: PageProps<"/product/[slug]">) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const user = await getCurrentUser();
  const [related, wished] = await Promise.all([
    getRelatedProducts(product.id, product.categoryId),
    user
      ? db.wishlistItem.findUnique({ where: { userId_productId: { userId: user.id, productId: product.id } } })
      : null,
  ]);
  const rating = averageRating(product.reviews);
  const path = `/product/${product.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${product.brand} ${product.modelCode} ${product.name}`,
    description: product.tagline,
    sku: product.modelCode,
    brand: { "@type": "Brand", name: product.brand },
    image: product.images.map((i) => i.url),
    // No public price in enquiry mode.
    ...(site.enquiryMode
      ? {}
      : {
          offers: {
            "@type": "Offer",
            price: (product.price / 100).toFixed(2),
            priceCurrency: site.currency,
            availability: product.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
            url: `${site.url}${path}`,
          },
        }),
    ...(product.reviews.length
      ? { aggregateRating: { "@type": "AggregateRating", ratingValue: rating.toFixed(1), reviewCount: product.reviews.length } }
      : {}),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <div className="container-x pt-6 pb-20">
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-[12px] text-subtle">
          <Link href="/shop" className="hover:text-ink">
            Equipment
          </Link>
          <span aria-hidden>/</span>
          <Link href={`/category/${product.category.slug}`} className="hover:text-ink">
            {product.category.name}
          </Link>
          <span aria-hidden>/</span>
          <span className="text-ink">{product.name}</span>
        </nav>

        <div className="grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
          <Gallery images={product.images} name={product.name} />

          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="space-y-6">
              {product.brand === site.partner.name ? (
                <ToorxLogo className="h-7 invert" /* white wordmark shown dark on the light page */ />
              ) : (
                <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-accent">{product.brand}</p>
              )}
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone="outline">{product.modelCode}</Badge>
                <Badge>{useTypeLabel[product.useType]}</Badge>
                {product.isNew && <Badge tone="dark">New</Badge>}
              </div>
              <div className="space-y-3">
                <h1 className="text-headline font-light tracking-display">{product.name}</h1>
                <p className="text-[15px] text-subtle">{product.tagline}</p>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-4">
                {site.enquiryMode ? (
                  <a href="#enquire" className="group/link inline-flex items-center gap-1.5 text-[15px] text-ink-soft hover:text-ink">
                    Price on request{" "}
                    <Arrow direction="down" className="text-accent transition-transform duration-300 group-hover/link:translate-y-0.5" />
                  </a>
                ) : (
                  <Price amount={product.price} compareAt={product.compareAtPrice} className="text-[22px] font-light" />
                )}
                {product.reviews.length > 0 && (
                  <a href="#reviews" className="flex items-center gap-2 text-[12px] text-subtle hover:text-ink">
                    <Stars rating={rating} /> {rating.toFixed(1)} · {product.reviews.length} reviews
                  </a>
                )}
              </div>

              <ul className="grid gap-2 border-y border-line py-5 text-[13px]">
                {product.highlights.map((h) => (
                  <li key={h} className="flex gap-3">
                    <span aria-hidden className="mt-[9px] size-1 shrink-0 rounded-full bg-accent" />
                    {h}
                  </li>
                ))}
              </ul>

              {site.enquiryMode ? (
                <EnquiryForm
                  product={{ id: product.id, name: product.name, modelCode: product.modelCode, brand: product.brand }}
                  user={user ? { name: user.name, email: user.email } : null}
                />
              ) : (
                <PurchasePanel
                  product={{
                    id: product.id,
                    slug: product.slug,
                    name: product.name,
                    modelCode: product.modelCode,
                    image: product.images[0]?.url ?? "",
                    price: product.price,
                    stock: product.stock,
                  }}
                />
              )}

              <div className="flex flex-wrap items-center justify-between gap-3">
                <form action={toggleWishlist}>
                  <input type="hidden" name="productId" value={product.id} />
                  <input type="hidden" name="returnTo" value={path} />
                  <button className="flex items-center gap-2 text-[12px] text-subtle hover:text-ink" aria-pressed={!!wished}>
                    <Heart className={cn("size-4", wished && "fill-accent text-accent")} strokeWidth={1.25} />
                    {wished ? "Saved to wishlist" : "Save to wishlist"}
                  </button>
                </form>
                <Link href="/consultation" className="text-[12px] text-subtle underline underline-offset-4 hover:text-ink">
                  Not sure it fits? Book a consultation
                </Link>
              </div>

              <div className="grid grid-cols-3 gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line text-[11.5px]">
                {[
                  { icon: Truck, t: "Delivery & installation available" },
                  { icon: ShieldCheck, t: product.specs.find(([k]) => k === "Warranty")?.[1].split("·")[0] ?? "Full warranty" },
                  { icon: Ruler, t: product.dimensions },
                ].map(({ icon: Icon, t }) => (
                  <div key={t} className="space-y-2 bg-canvas p-4">
                    <Icon className="size-4" strokeWidth={1.25} />
                    <p className="leading-snug text-ink-soft">{t}</p>
                  </div>
                ))}
              </div>

              <div>
                <Detail title="Overview" open>
                  <p>{product.description}</p>
                </Detail>
                <Detail title="Specifications">
                  <dl className="divide-y divide-line">
                    {product.specs.map(([k, v]) => (
                      <div key={k} className="grid grid-cols-[42%_1fr] gap-4 py-2.5">
                        <dt className="text-subtle">{k}</dt>
                        <dd>{v}</dd>
                      </div>
                    ))}
                  </dl>
                </Detail>
                <Detail title="Dimensions & materials">
                  <dl className="divide-y divide-line">
                    <div className="grid grid-cols-[42%_1fr] gap-4 py-2.5">
                      <dt className="text-subtle">Dimensions (L × W × H)</dt>
                      <dd>{product.dimensions}</dd>
                    </div>
                    <div className="grid grid-cols-[42%_1fr] gap-4 py-2.5">
                      <dt className="text-subtle">Materials</dt>
                      <dd>{product.materials}</dd>
                    </div>
                  </dl>
                </Detail>
                <Detail title="Delivery & installation">
                  <p>
                    {site.enquiryMode
                      ? "Delivery and professional installation are available. The UNI sports team places the equipment in your room of choice, assembles and sets it up, and removes all packaging. Delivery options and costs are confirmed with your quote."
                      : "Standard curbside delivery in 5–10 business days, complimentary on orders over $1,500. With delivery & installation, the UNI sports team places the equipment in your room of choice, assembles and sets it up, and removes all packaging. You’ll receive a call to schedule a two-hour window."}
                  </p>
                </Detail>
                <Detail title="Warranty & returns">
                  <p>
                    {product.specs.find(([k]) => k === "Warranty")?.[1] ?? "Full manufacturer warranty"}. {site.enquiryMode
                      ? "Returns and warranty terms are confirmed with your quote."
                      : "Returns accepted within 30 days of delivery in original condition; we collect large items from your home."}
                  </p>
                </Detail>
              </div>
            </div>
          </div>
        </div>

        <section id="reviews" className="scroll-mt-24 pt-24">
          <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
            <div className="space-y-4">
              <Eyebrow>Reviews</Eyebrow>
              <p className="text-[clamp(2.4rem,4vw,3.4rem)] font-light tracking-display">{rating.toFixed(1)}</p>
              <Stars rating={rating} />
              <p className="text-[12px] text-subtle">Based on {product.reviews.length} verified owners</p>
            </div>
            <ul className="divide-y divide-line border-y border-line">
              {product.reviews.map((r) => (
                <li key={r.id} className="grid gap-3 py-6 sm:grid-cols-[180px_1fr] sm:gap-8">
                  <div className="text-[12px] text-subtle">
                    <p className="text-[13px] text-ink">{r.author}</p>
                    {r.location && <p>{r.location}</p>}
                    <p>{formatDate(r.createdAt)}</p>
                  </div>
                  <div className="space-y-2">
                    <Stars rating={r.rating} />
                    <p className="text-[14px]">{r.title}</p>
                    <p className="text-[13.5px] leading-relaxed text-ink-soft">{r.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {related.length > 0 && (
          <section className="pt-24">
            <SectionHeader
              eyebrow="Complete the space"
              lead="Pairs well"
              rest={`with the ${product.name}.`}
              aside={
                <ButtonLink href={`/category/${product.category.slug}`} variant="outline" size="sm" glyph>
                  More {product.category.name}
                </ButtonLink>
              }
            />
            <div className="mt-10">
              <ProductGrid products={related} columns={4} className="2xl:grid-cols-4" />
            </div>
          </section>
        )}
      </div>
    </>
  );
}
