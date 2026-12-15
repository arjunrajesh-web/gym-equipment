import Image from "next/image";
import Link from "next/link";
import { ArrowDown, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/reveal";
import { Arrow } from "@/components/ui/arrow";
import { Stars } from "@/components/ui/misc";
import {
  ChipArrow,
  V3MachinesBrowser,
  V3ServiceCarousel,
  type V3Machine,
  type V3Service,
} from "@/components/home/v3-interactive";

// V3 "Showroom": wide uppercase display type, rounded panels, stacked collection cards.
// Photos are Unsplash placeholders (free licence): swap for UNI sports / Toorx photography later.
const u = (id: string) => `https://images.unsplash.com/photo-${id}`;

const img = {
  hero: { src: u("1757924284732-4189190321cf"), alt: "A bright gym with treadmills under white linear ceiling lights, beside tall windows" },
};

const services: V3Service[] = [
  {
    prefix: "UNI",
    name: "Planning",
    body: "A specialist reviews your space and goals, then designs a layout and equipment list. Free of charge.",
    href: "/consultation",
    image: { src: u("1770513649465-2c60c8039806"), alt: "A wide, dark gym hall with equipment" },
  },
  {
    prefix: "UNI",
    name: "Showroom",
    body: "Try treadmills, bikes and strength machines in person before you decide.",
    href: "/consultation",
    image: { src: u("1633394782240-f81aba3f850d"), alt: "A person walking on a treadmill by a window" },
  },
  {
    prefix: "UNI",
    name: "Delivery",
    body: "Our team delivers, assembles and sets up every machine, then shows you how to use it.",
    href: "/consultation",
    image: { src: u("1558611848-73f7eb4001a1"), alt: "A barbell on a squat rack beside dumbbells" },
  },
  {
    prefix: "UNI",
    name: "Care",
    body: "Every Toorx machine keeps its manufacturer warranty, with service and support handled by UNI sports.",
    href: "/consultation",
    image: { src: u("1571388072750-31a921b3d900"), alt: "A woman training on an elliptical cross-trainer" },
  },
  {
    prefix: "UNI",
    name: "Fit-outs",
    body: "Complete equipment packages for studios, hotels, offices and residential gyms.",
    href: "/consultation",
    image: { src: u("1637430308606-86576d8fef3c"), alt: "A strength area with benches and machines" },
  },
];

const faqs = [
  ["Do you deliver and install the equipment?", "Yes. Our team delivers, assembles and sets up every machine, and shows you how to use it."],
  ["Is the equipment covered by a warranty?", "Every Toorx machine comes with its manufacturer warranty, and UNI sports handles service and support."],
  ["Can you help plan a full home or commercial gym?", "Book a free consultation. A specialist reviews your space and goals and recommends equipment and a layout."],
  ["How quickly will I hear back after an enquiry?", "We usually reply within one working day with price, availability and delivery options."],
  ["Can I see the equipment before buying?", "Contact us to arrange a visit to the UNI sports showroom and try the machines in person."],
];

/* ── Pieces ─────────────────────────────────────────────────────────── */

function Label({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={cn("flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] text-subtle", className)}>
      <span aria-hidden className="h-px w-8 bg-accent" />
      {children}
    </p>
  );
}

function WideHeading({ as: Tag = "h2", children, className }: { as?: "h1" | "h2" | "h3"; children: React.ReactNode; className?: string }) {
  // Leading goes last: tailwind-merge drops a leading-* that comes before a text-[size] class.
  return <Tag className={cn("font-wide font-normal uppercase tracking-[-0.01em]", className, "leading-[0.98]")}>{children}</Tag>;
}

function ChipButton({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <Link
      href={href}
      className={cn(
        "group/btn inline-flex h-12 items-center gap-4 rounded-lg pl-5 pr-2 text-[13px] font-medium transition-colors",
        className ?? "bg-black/60 text-white backdrop-blur-md hover:bg-black/80",
      )}
    >
      {children}
      <ChipArrow />
    </Link>
  );
}

/* ── 1. Hero ────────────────────────────────────────────────────────── */

export function V3Hero() {
  return (
    <section className="relative h-svh min-h-[640px] overflow-hidden bg-black">
      <Image src={img.hero.src} alt={img.hero.alt} fill priority sizes="100vw" quality={85} className="object-cover object-[65%_50%]" />
      {/* Light shade on the left keeps the white text readable without dimming the room. */}
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.78)_0%,rgba(0,0,0,0.5)_36%,rgba(0,0,0,0.08)_62%,transparent_80%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.45)_0%,transparent_22%,transparent_72%,rgba(0,0,0,0.6)_100%)]" />

      {/* Lighting: white ceiling glow, a red rim light, and a slow beam sweeping across. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden mix-blend-screen">
        <div className="light-pulse absolute -top-1/4 right-[-10%] h-[80%] w-[75%] bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.38),rgba(255,255,255,0.08)_45%,transparent_70%)]" />
        <div className="absolute -bottom-1/3 -left-[15%] h-[70%] w-[55%] bg-[radial-gradient(ellipse_at_center,rgba(255,0,42,0.22),transparent_65%)]" />
        <div className="light-sweep absolute inset-y-0 left-0 w-1/4 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.16),transparent)]" />
      </div>

      <div className="container-x relative flex h-full flex-col pb-8 pt-28 sm:pt-32">
        <div className="flex animate-fade-in items-center gap-2 self-start rounded-md bg-white/10 py-1 pl-1 pr-3 text-[11.5px] text-white/85 backdrop-blur-md">
          <span className="rounded bg-accent-deep px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">New</span>
          Toorx collection 2026
        </div>

        <WideHeading as="h1" className="mt-7 max-w-[15ch] animate-fade-in text-[clamp(1.85rem,6.2vw,5.8rem)] text-white [animation-delay:100ms]">
          Train on something <span className="text-accent">exceptional</span>
        </WideHeading>

        <p className="mt-6 max-w-md animate-fade-in text-[14px] leading-relaxed text-white/85 [text-shadow:0_1px_12px_rgba(0,0,0,0.6)] [animation-delay:180ms]">
          <strong className="font-medium text-white">Toorx treadmills, bikes and strength systems</strong>, with planning, delivery,
          installation and after-sales care from <strong className="font-medium text-white">one UNI sports team.</strong>
        </p>

        <div className="mt-9 animate-fade-in [animation-delay:260ms]">
          <ChipButton href="#machines" className="bg-white text-black shadow-[0_10px_40px_-8px_rgba(255,255,255,0.45)] hover:bg-white/90">
            View machines
          </ChipButton>
        </div>

        <div className="mt-auto flex items-end justify-between gap-6">
          <a href="#categories" className="flex items-center gap-2 text-[12.5px] text-white/75 transition-colors hover:text-white">
            <ArrowDown className="size-4 animate-bounce" strokeWidth={1.75} aria-hidden />
            Scroll
          </a>
          <span className="hidden text-[11px] uppercase tracking-[0.22em] text-white/60 sm:block">Home of Toorx</span>
        </div>
      </div>
    </section>
  );
}

/* ── 2. Category panel ──────────────────────────────────────────────── */

type CategoryData = { slug: string; name: string; image: string; _count: { products: number } };

export function V3CategoryPanel({ categories }: { categories: CategoryData[] }) {
  return (
    <section id="categories" className="scroll-mt-20 bg-white pt-4 sm:pt-6">
      <div className="container-x">
      <div className="overflow-hidden rounded-2xl bg-neutral-100 px-5 text-neutral-950 py-8 sm:px-10 sm:py-12 lg:px-14 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <WideHeading className="text-[clamp(1.7rem,3.4vw,3.1rem)]">
              Built to perform.
              <br />
              <span className="text-accent-deep">Made to last.</span>
            </WideHeading>
          </Reveal>
          <Reveal delay={0.1} className="lg:self-end">
            <p className="max-w-md text-[14px] leading-relaxed text-neutral-600 lg:ml-auto">
              <strong className="font-medium text-neutral-950">UNI sports is the home of Toorx.</strong> Every machine we carry is chosen for its
              ergonomics, build quality and feel, so each session feels as good as the first.
            </p>
          </Reveal>
        </div>

        <ul className="no-scrollbar -mx-5 mt-12 flex snap-x gap-3 overflow-x-auto scroll-px-5 px-5 sm:-mx-10 sm:scroll-px-10 sm:px-10 lg:-mx-14 lg:mt-20 lg:gap-4 lg:scroll-px-14 lg:px-14">
          {categories.map((c) => (
            <li key={c.slug} className="w-[44%] shrink-0 snap-start sm:w-[30%] lg:w-[calc((100%-4rem)/5)]">
              <Link href={`/category/${c.slug}`} className="group/cat block">
                <div className="relative aspect-square overflow-hidden rounded-xl bg-neutral-200">
                  <Image
                    src={c.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 19vw, 44vw"
                    className="object-cover brightness-[0.85] transition-[transform,filter] duration-700 ease-[var(--ease-soft)] group-hover/cat:scale-105 group-hover/cat:brightness-100"
                  />
                  <span
                    aria-hidden
                    className="absolute right-3 top-3 grid size-8 scale-75 place-items-center rounded-md bg-accent-deep text-white opacity-0 transition-all duration-300 group-hover/cat:scale-100 group-hover/cat:opacity-100"
                  >
                    <Arrow className="size-4" />
                  </span>
                </div>
                <p className="mt-4 font-wide text-[12px] uppercase tracking-wide text-neutral-950 transition-colors group-hover/cat:text-accent-deep">{c.name}</p>
                <p className="mt-1 text-[11.5px] text-neutral-500">
                  {c._count.products} {c._count.products === 1 ? "model" : "models"}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      </div>
    </section>
  );
}

/* ── 3. Marquee ─────────────────────────────────────────────────────── */

export function V3Marquee({ words }: { words: string[] }) {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {words.map((w) => (
        <li key={w} className="flex items-center font-wide text-[clamp(1.1rem,2vw,1.7rem)] uppercase text-neutral-950">
          <span className="px-8 sm:px-10">{w}</span>
          <span aria-hidden className="text-[0.7em] text-accent-deep">
            ✦
          </span>
        </li>
      ))}
    </ul>
  );
  return (
    <section aria-label="What we offer" className="overflow-hidden border-b border-neutral-200 bg-white pb-12 pt-14 sm:pb-16 sm:pt-20">
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {row(false)}
        {row(true)}
      </div>
    </section>
  );
}

/* ── 4. Services ────────────────────────────────────────────────────── */

export function V3Services() {
  return (
    <section id="services" className="relative scroll-mt-20 overflow-hidden bg-white py-24 text-neutral-950 sm:py-32">
      <div aria-hidden className="pointer-events-none absolute -left-64 -top-40 size-[640px] rounded-full border border-neutral-200" />
      <div aria-hidden className="pointer-events-none absolute -right-72 bottom-[-22rem] size-[820px] rounded-full border border-neutral-200" />
      <div aria-hidden className="pointer-events-none absolute -right-40 top-10 size-[420px] rounded-full bg-accent/10 blur-[120px]" />

      <div className="container-x relative grid gap-8 lg:grid-cols-2 lg:items-end">
        <Reveal className="space-y-6">
          <Label className="text-neutral-500">Beyond the machines</Label>
          <WideHeading className="text-[clamp(1.9rem,4vw,3.6rem)]">
            One team,
            <br />
            <span className="text-accent-deep">start to finish</span>
          </WideHeading>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="max-w-md text-[14px] leading-relaxed text-neutral-600 lg:ml-auto">
            From the first sketch of your space to years of service, UNI sports looks after every step, so your gym is ready
            when you are.
          </p>
        </Reveal>
      </div>

      <Reveal className="relative mt-14">
        <V3ServiceCarousel services={services} light />
      </Reveal>
    </section>
  );
}

/* ── 5. Collections (stacked cards) ─────────────────────────────────── */

export type V3Collection = {
  title: string;
  body: string;
  href: string;
  tone: "white" | "red" | "black";
  product: { name: string; modelCode: string; image: { url: string; alt: string } | null } | null;
};

const tones = {
  white: { card: "border border-neutral-200 bg-white", num: "text-neutral-500", title: "text-neutral-950", body: "text-neutral-600", bar: "bg-accent", btn: "bg-black text-white hover:bg-neutral-800" },
  black: { card: "border border-line-strong bg-black", num: "text-white/70", title: "text-white", body: "text-white/75", bar: "bg-accent", btn: "bg-white text-black hover:bg-white/85" },
  red: { card: "bg-accent-deep", num: "text-white/80", title: "text-white", body: "text-white/85", bar: "bg-white", btn: "bg-black text-white hover:bg-neutral-900" },
} as const;

export function V3Collections({ collections }: { collections: V3Collection[] }) {
  return (
    <section id="collections" className="scroll-mt-20 bg-neutral-100 py-24 text-neutral-950 sm:py-32">
      <div className="container-x">
      <Reveal className="mb-12 grid gap-6 lg:mb-16 lg:grid-cols-2 lg:items-end">
        <div className="space-y-6">
          <Label className="text-neutral-500">Collections</Label>
          <WideHeading className="text-[clamp(1.9rem,4vw,3.6rem)]">
            Equipment for
            <br />
            <span className="text-neutral-500">every kind of training</span>
          </WideHeading>
        </div>
      </Reveal>

      <div className="space-y-6">
        {collections.map((c, i) => {
          const tone = tones[c.tone];
          return (
            <article
              key={c.title}
              style={{ top: `${88 + i * 18}px` }}
              className={cn(
                "sticky grid gap-4 overflow-hidden rounded-2xl p-3 shadow-[0_-18px_50px_-30px_rgba(0,0,0,0.3)] sm:p-4 lg:min-h-[540px] lg:grid-cols-[1.15fr_0.85fr]",
                tone.card,
              )}
            >
              <div className="flex flex-col p-4 sm:p-8">
                <span className={cn("font-wide text-[13px]", tone.num)}>{String(i + 1).padStart(2, "0")}</span>
                <div className="mt-16 lg:mt-auto">
                  <h3 className={cn("font-wide text-[clamp(1.9rem,4.4vw,4rem)] font-normal uppercase leading-[0.95]", tone.title)}>{c.title}</h3>
                  <p className={cn("mt-5 max-w-md text-[14px] leading-relaxed", tone.body)}>{c.body}</p>
                  <ChipButton href={c.href} className={cn("mt-8", tone.btn)}>
                    Explore {c.title.toLowerCase()}
                  </ChipButton>
                </div>
              </div>

              <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-stone-deep lg:aspect-auto">
                {c.product?.image && (
                  <Image src={c.product.image.url} alt={c.product.image.alt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
                )}
                <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.55),transparent_45%)]" />
                {c.product && (
                  <div className="absolute bottom-5 left-5 top-5 flex gap-3">
                    <div className="relative w-1.5 rounded-full bg-white/20">
                      <span className={cn("absolute inset-x-0 top-0 h-1/3 rounded-full", tone.bar)} />
                    </div>
                    <p className="mt-[calc(33%-0.6rem)] max-w-[11rem] text-[10.5px] uppercase leading-snug tracking-wider text-white">
                      Toorx {c.product.modelCode}
                      <br />
                      <span className="text-white/70">{c.product.name}</span>
                    </p>
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
      </div>
    </section>
  );
}

/* ── 6. Machines ────────────────────────────────────────────────────── */

export function V3Machines({ machines, tabs }: { machines: V3Machine[]; tabs: { slug: string; name: string }[] }) {
  return (
    <section id="machines" className="scroll-mt-20 bg-white py-24 text-neutral-950 sm:py-28">
      <div className="container-x mb-10 flex flex-wrap items-end justify-between gap-6">
        <Reveal>
          <WideHeading className="text-[clamp(2.1rem,5vw,4.4rem)]">Our machines</WideHeading>
        </Reveal>
        <p className="text-[13px] text-neutral-500">{machines.length} Toorx models · price on enquiry</p>
      </div>
      <V3MachinesBrowser machines={machines} tabs={tabs} />
    </section>
  );
}

/* ── 7. Featured machine ────────────────────────────────────────────── */

export type V3Feature = {
  slug: string;
  name: string;
  modelCode: string;
  tagline: string;
  image: { url: string; alt: string } | null;
};

export function V3Featured({ product }: { product: V3Feature }) {
  return (
    <section className="relative overflow-hidden border-t border-neutral-200 bg-white py-24 text-center text-neutral-950 sm:py-32">
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-[55%] h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-accent/10 blur-[140px]" />
      <div className="container-x relative">
        <Reveal>
          <p
            aria-hidden
            className="font-wide select-none bg-[linear-gradient(180deg,#5a5a5a_0%,#b4b4b4_38%,#1c1c1c_54%,#7a7a7a_70%,#2c2c2c_100%)] bg-clip-text text-[clamp(3rem,13vw,13rem)] font-bold uppercase leading-[0.9] tracking-[-0.02em] text-transparent"
          >
            {product.modelCode}
          </p>
        </Reveal>
        <Reveal delay={0.1} className="mx-auto mt-10 max-w-2xl">
          <WideHeading className="text-[clamp(1.2rem,2.3vw,2rem)]">Meet the {product.name}</WideHeading>
          <p className="mx-auto mt-5 max-w-lg text-[14px] leading-relaxed text-neutral-600">{product.tagline}</p>
          <ChipButton href={`/product/${product.slug}`} className="mt-9 bg-black text-white hover:bg-neutral-800">
            Discover the {product.modelCode}
          </ChipButton>
        </Reveal>
        {product.image && (
          <Reveal delay={0.15} className="relative mx-auto mt-16 aspect-[16/10] max-w-5xl overflow-hidden rounded-2xl bg-neutral-200 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.45)] sm:aspect-[16/8]">
            <Image src={product.image.url} alt={product.image.alt} fill sizes="(min-width: 1024px) 64rem, 100vw" className="object-cover" />
                      </Reveal>
        )}
      </div>
    </section>
  );
}

/* ── 8. Testimonials ───────────────────────────────────────────────── */

export type V3Review = {
  id: string;
  author: string;
  location: string | null;
  rating: number;
  title: string;
  body: string;
  product: { name: string; slug: string; image: { url: string; alt: string } | null };
};

export function V3Testimonials({ reviews, average, count }: { reviews: V3Review[]; average: number; count: number }) {
  if (reviews.length === 0) return null;
  return (
    <section aria-labelledby="v3-reviews" className="bg-neutral-100 py-24 text-neutral-950 sm:py-32">
      <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <Reveal className="space-y-8 lg:sticky lg:top-28 lg:self-start">
          <Label className="text-neutral-500">Customer reviews</Label>
          <h2 id="v3-reviews" className="font-wide text-[clamp(1.9rem,4vw,3.6rem)] font-normal uppercase leading-[0.98] tracking-[-0.01em]">
            Trusted by
            <br />
            <span className="text-accent-deep">people who train</span>
          </h2>
          <div className="flex items-end gap-5 border-t border-neutral-300 pt-8">
            <span className="font-wide text-[clamp(3.5rem,7vw,6rem)] leading-[0.8]">{average.toFixed(1)}</span>
            <div className="space-y-1.5 pb-1">
              <Stars rating={average} className="text-accent-deep [&_svg]:size-4" />
              <p className="text-[12.5px] text-neutral-500">Average from {count} reviews</p>
            </div>
          </div>
          <ChipButton href="/shop?sort=popular" className="bg-black text-white hover:bg-neutral-800">
            Shop best sellers
          </ChipButton>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2">
          {reviews.map((r, i) => (
            <Reveal key={r.id} delay={i * 0.08} className={cn(i === 0 && "sm:col-span-2")}>
              <figure className="flex h-full flex-col rounded-2xl border border-neutral-200 bg-white p-6 shadow-[0_24px_60px_-40px_rgba(0,0,0,0.35)] sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <Stars rating={r.rating} className="text-accent-deep [&_svg]:size-3.5" />
                  <span aria-hidden className="font-wide -mt-2 text-[3.5rem] leading-none text-accent-deep">
                    “
                  </span>
                </div>
                <p className={cn("font-medium", i === 0 ? "text-[16px]" : "text-[14.5px]")}>{r.title}</p>
                <blockquote
                  className={cn(
                    "mb-8 mt-2 leading-relaxed",
                    i === 0 ? "text-[clamp(1.1rem,1.6vw,1.4rem)] text-neutral-800" : "text-[14px] text-neutral-600",
                  )}
                >
                  {r.body}
                </blockquote>
                <figcaption className="mt-auto flex items-center gap-3 border-t border-neutral-200 pt-5">
                  <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-full bg-black text-[14px] font-medium text-white">
                    {r.author.charAt(0)}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[13.5px] font-medium">{r.author}</span>
                    <span className="block text-[12px] text-neutral-500">{r.location ?? "Verified buyer"}</span>
                  </span>
                  <Link
                    href={`/product/${r.product.slug}`}
                    aria-label={`View the ${r.product.name}`}
                    className={cn("group/p flex shrink-0 items-center gap-2.5 rounded-lg border border-neutral-200 p-1 transition-colors hover:border-neutral-950", i === 0 && "sm:pr-3")}
                  >
                    {r.product.image && (
                      <span className="relative size-9 shrink-0 overflow-hidden rounded-md bg-neutral-200">
                        <Image src={r.product.image.url} alt="" fill sizes="36px" className="object-cover" />
                      </span>
                    )}
                    <span className={cn("hidden max-w-[10rem] truncate text-[12px] text-neutral-700 group-hover/p:text-neutral-950", i === 0 && "sm:block")}>
                      {r.product.name}
                    </span>
                  </Link>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── 9. FAQ ─────────────────────────────────────────────────────────── */

export function V3Faq() {
  return (
    <section id="faq" className="scroll-mt-20 bg-white py-24 text-neutral-950 sm:py-32">
      <div className="container-x grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <Reveal className="space-y-7">
          <WideHeading className="text-[clamp(2rem,4.4vw,4rem)]">
            Any
            <br />
            <span className="text-accent-deep">questions?</span>
          </WideHeading>
          <p className="max-w-sm text-[14px] leading-relaxed text-neutral-600">
            Can’t find what you’re looking for? Our specialists reply within one working day.
          </p>
          <ChipButton href="/consultation" className="bg-black text-white hover:bg-neutral-800">
            Talk to a specialist
          </ChipButton>
        </Reveal>
        <div className="space-y-3">
          {faqs.map(([q, a]) => (
            <details key={q} className="group/faq rounded-xl border border-neutral-200 bg-neutral-50 transition-colors open:border-neutral-300 open:bg-white open:shadow-[0_10px_40px_-20px_rgba(0,0,0,0.25)]">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 px-6 py-5 text-[15px] [&::-webkit-details-marker]:hidden">
                {q}
                <span
                  aria-hidden
                  className="grid size-8 shrink-0 place-items-center rounded-md bg-neutral-200 text-neutral-950 transition-colors group-open/faq:bg-accent-deep group-open/faq:text-white"
                >
                  <Plus className="size-4 transition-transform duration-300 group-open/faq:rotate-45" strokeWidth={1.75} />
                </span>
              </summary>
              <p className="max-w-xl px-6 pb-6 text-[13.5px] leading-relaxed text-neutral-600">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
