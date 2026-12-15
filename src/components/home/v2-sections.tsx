import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Star } from "lucide-react";
import { site } from "@/config/site";
import { media } from "@/config/media";
import type { ProductCardData } from "@/lib/catalog";
import { Price } from "@/components/ui/misc";
import { Reveal } from "@/components/ui/reveal";
import { Arrow } from "@/components/ui/arrow";

type CategoryData = { slug: string; name: string; image: string; _count: { products: number } };

/* ------------------------------------------------------------------ */
/* Shared                                                              */
/* ------------------------------------------------------------------ */

function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="group/l inline-flex shrink-0 items-center gap-1.5 border-b border-line-strong pb-1 text-[13px] text-ink transition-colors hover:border-accent"
    >
      {children}
      <Arrow className="transition-transform duration-300 group-hover/l:translate-x-0.5 group-hover/l:-translate-y-0.5" />
    </Link>
  );
}

function SectionHead({
  index,
  label,
  title,
  muted,
  action,
}: {
  index: string;
  label: string;
  title: ReactNode;
  muted?: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
      <div className="space-y-6">
        <p className="flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-subtle">
          <span className="tabular-nums text-accent">{index}</span>
          <span aria-hidden className="h-px w-8 bg-line-strong" />
          {label}
        </p>
        <h2 className="max-w-2xl text-[clamp(2rem,3.4vw,3.2rem)] font-light leading-[1.05] tracking-[-0.04em] text-balance">
          {title} {muted && <span className="text-mute">{muted}</span>}
        </h2>
      </div>
      {action}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Best sellers                                                        */
/* ------------------------------------------------------------------ */

function MinimalProductCard({ product, priority }: { product: ProductCardData; priority?: boolean }) {
  const [first, second] = product.images;
  return (
    <Link href={`/product/${product.slug}`} className="group/p block">
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-stone">
        {first && (
          <Image
            src={first.url}
            alt={first.alt}
            fill
            priority={priority}
            sizes="(min-width: 1024px) 24vw, (min-width: 640px) 48vw, 100vw"
            className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-soft)] group-hover/p:scale-[1.04]"
          />
        )}
        {second && (
          <Image
            src={second.url}
            alt=""
            fill
            sizes="(min-width: 1024px) 24vw, (min-width: 640px) 48vw, 100vw"
            className="object-cover opacity-0 transition-opacity duration-700 ease-[var(--ease-soft)] group-hover/p:opacity-100"
          />
        )}
        {product.isNew && (
          <span className="absolute left-4 top-4 rounded-full bg-canvas/80 px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] text-ink backdrop-blur">
            New
          </span>
        )}
      </div>
      <div className="mt-4 flex items-start justify-between gap-4 sm:mt-5">
        <div className="min-w-0">
          <p className="truncate text-[13.5px] tracking-[-0.01em] sm:text-[15px]">{product.name}</p>
          <p className="mt-1 text-[12px] text-subtle">
            {product.brand} · {product.modelCode}
          </p>
        </div>
        <span className="hidden shrink-0 items-center gap-1 pt-0.5 text-[12.5px] text-subtle transition-colors group-hover/p:text-accent sm:inline-flex">
          {site.enquiryMode ? "Enquire" : <Price amount={product.price} compareAt={product.compareAtPrice} />}
          <Arrow className="transition-transform duration-300 group-hover/p:translate-x-0.5 group-hover/p:-translate-y-0.5" />
        </span>
      </div>
    </Link>
  );
}

export function V2BestSellers({ products }: { products: ProductCardData[] }) {
  return (
    <section className="container-x py-28 sm:py-36">
      <SectionHead
        index="01"
        label="Best sellers"
        title="Most-loved equipment,"
        muted="chosen by people who train."
        action={<TextLink href="/shop?sort=popular">View all equipment</TextLink>}
      />
      <div className="mt-16 grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-5 sm:gap-y-14 lg:grid-cols-4 2xl:gap-x-8">
        {products.map((p, i) => (
          <Reveal key={p.id} delay={(i % 4) * 0.06}>
            <MinimalProductCard product={p} priority={i < 2} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Categories                                                          */
/* ------------------------------------------------------------------ */

export function V2Categories({ categories }: { categories: CategoryData[] }) {
  return (
    <section className="container-x pb-28 sm:pb-36">
      <SectionHead
        index="02"
        label="Categories"
        title="Shop by category,"
        muted="everything for your gym."
        action={<TextLink href="/shop">Browse all</TextLink>}
      />
      <div className="mt-16 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4 2xl:gap-6">
        {categories.map((c, i) => (
          <Reveal key={c.slug} delay={(i % 4) * 0.06}>
            <Link href={`/category/${c.slug}`} className="group/cat relative block aspect-[3/4] overflow-hidden rounded-2xl bg-stone">
              <Image
                src={c.image}
                alt=""
                fill
                sizes="(min-width: 1024px) 24vw, 48vw"
                className="object-cover brightness-[0.82] contrast-[1.05] saturate-[0.85] transition-[transform,filter] duration-[1.4s] ease-[var(--ease-soft)] group-hover/cat:scale-[1.05] group-hover/cat:brightness-100 group-hover/cat:saturate-100"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0)_45%,rgba(0,0,0,0.78)_100%)]" />
              <span
                aria-hidden
                className="absolute right-4 top-4 grid size-9 place-items-center rounded-full bg-white/10 text-white opacity-0 backdrop-blur transition-[opacity,background-color] duration-500 group-hover/cat:bg-accent-deep group-hover/cat:opacity-100"
              >
                <Arrow />
              </span>
              <div className="absolute inset-x-4 bottom-4 text-white sm:inset-x-6 sm:bottom-6">
                <p className="text-[clamp(1.05rem,1.6vw,1.45rem)] font-light leading-tight tracking-[-0.03em]">{c.name}</p>
                <p className="mt-1.5 text-[11px] uppercase tracking-[0.18em] text-white/60">
                  {c._count.products} {c._count.products === 1 ? "product" : "products"}
                </p>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* About                                                               */
/* ------------------------------------------------------------------ */

export function V2About({ productCount, categoryCount }: { productCount: number; categoryCount: number }) {
  const stats = [
    [String(productCount), "Toorx models"],
    [String(categoryCount), "Categories"],
    ["Free", "Gym planning"],
  ];
  return (
    <section className="bg-stone">
      <div className="container-x py-28 sm:py-36">
        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
          <Reveal className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-stone-deep lg:order-2">
            <Image src={media.spaces[4].src} alt={media.spaces[4].alt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
          </Reveal>
          <Reveal delay={0.1} className="space-y-12">
            <SectionHead index="03" label="About us" title="UNI sports," muted="the home of Toorx fitness equipment." />
            <p className="max-w-lg text-[15px] leading-[1.8] text-ink-soft">
              From home gyms to professional training floors, we help you choose the right equipment for the way you
              train. Then our team delivers, installs and supports every machine.
            </p>
            <dl className="grid max-w-lg grid-cols-3 gap-6 border-t border-line-strong/70 pt-8">
              {stats.map(([v, l]) => (
                <div key={l}>
                  <dt className="sr-only">{l}</dt>
                  <dd className="text-[clamp(1.8rem,2.8vw,2.6rem)] font-light leading-none tracking-[-0.04em]">{v}</dd>
                  <dd className="mt-2 text-[12px] text-subtle">{l}</dd>
                </div>
              ))}
            </dl>
            <TextLink href="/consultation">Book a free consultation</TextLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Blog listing                                                        */
/* ------------------------------------------------------------------ */

export function V2Journal() {
  const posts = [
    {
      tag: "Home gym",
      title: "Planning a home gym that works",
      text: "Measure the room, check ceiling height and flooring, then start with one cardio and one strength machine.",
      href: "/consultation",
      image: media.spaces[5].src,
    },
    {
      tag: "Cardio",
      title: "How to choose the right treadmill",
      text: "Compare motor power, running surface and incline range, and decide whether you need it to fold away.",
      href: "/category/treadmills",
      image: media.spaces[0].src,
    },
    {
      tag: "Strength",
      title: "Strength basics: benches, racks and weights",
      text: "An adjustable bench and a set of dumbbells cover most moves. Add a rack when you're ready to lift heavier.",
      href: "/category/benches-racks",
      image: media.spaces[3].src,
    },
  ];
  return (
    <section className="container-x py-28 sm:py-36">
      <SectionHead
        index="04"
        label="Journal"
        title="Advice from our team,"
        muted="to help you train smarter."
        action={<TextLink href="/consultation">Ask a specialist</TextLink>}
      />
      <div className="mt-16 grid gap-x-6 gap-y-14 md:grid-cols-3 2xl:gap-x-8">
        {posts.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.08}>
            <Link href={p.href} className="group/post block">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-stone">
                <Image
                  src={p.image}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 32vw, 100vw"
                  className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-soft)] group-hover/post:scale-[1.04]"
                />
              </div>
              <p className="mt-6 text-[11px] uppercase tracking-[0.2em] text-accent">{p.tag}</p>
              <h3 className="mt-3 text-[20px] leading-snug tracking-[-0.02em] transition-colors group-hover/post:text-white">
                {p.title}
              </h3>
              <p className="mt-3 text-[13.5px] leading-relaxed text-subtle">{p.text}</p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-[13px] text-ink-soft transition-colors group-hover/post:text-accent">
                Read more
                <Arrow className="transition-transform duration-300 group-hover/post:translate-x-0.5 group-hover/post:-translate-y-0.5" />
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Testimonials                                                        */
/* ------------------------------------------------------------------ */

export type ReviewData = {
  id: string;
  author: string;
  location: string | null;
  rating: number;
  title: string;
  body: string;
  product: { name: string; slug: string };
};

export function V2Testimonials({ average, count, reviews }: { average: number; count: number; reviews: ReviewData[] }) {
  if (count === 0 || reviews.length === 0) return null;
  return (
    <section className="border-t border-line">
      <div className="container-x py-28 sm:py-36">
        <SectionHead
          index="05"
          label="Testimonials"
          title="Trusted by people"
          muted="who train every day."
          action={
            <p className="flex items-center gap-3 text-[13px] text-subtle">
              <Star aria-hidden className="size-4 fill-accent text-accent" />
              <span>
                <span className="text-ink">{average.toFixed(1)}</span> / 5 · {count} reviews
              </span>
            </p>
          }
        />
        <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3">
          {reviews.map((r, i) => (
            <Reveal key={r.id} delay={i * 0.08} className="bg-canvas">
              <figure className="flex h-full flex-col p-8 sm:p-10">
                <span aria-hidden className="font-serif text-[56px] leading-none text-accent">
                  &ldquo;
                </span>
                <blockquote className="mt-2 flex-1">
                  <p className="text-[18px] leading-relaxed tracking-[-0.01em]">{r.body}</p>
                </blockquote>
                <figcaption className="mt-10 flex items-center gap-3 text-[13px]">
                  <span aria-hidden className="grid size-9 place-items-center rounded-full bg-stone-deep text-[12px] font-medium text-ink">
                    {r.author.charAt(0)}
                  </span>
                  <span>
                    <span className="block text-ink">{r.author}</span>
                    <Link href={`/product/${r.product.slug}`} className="block text-subtle hover:text-accent">
                      {r.product.name}
                    </Link>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
