import Image from "next/image";
import Link from "next/link";
import { Lock, MessageSquareText, RotateCcw, ShieldCheck, Truck, Wrench } from "lucide-react";
import { site } from "@/config/site";
import { media } from "@/config/media";
import { ButtonLink } from "@/components/ui/button";
import { Eyebrow, SectionHeader, TwoTone } from "@/components/ui/typography";
import { Reveal } from "@/components/ui/reveal";
import { ToorxLogo } from "@/components/layout/logo";
import { ArrowCircle } from "@/components/ui/arrow";

export function CategoryTiles({
  categories,
}: {
  categories: { slug: string; name: string; image: string; _count: { products: number } }[];
}) {
  return (
    <section className="container-x py-24 sm:py-32">
      <SectionHeader
        eyebrow="Categories"
        lead="Every discipline,"
        rest="one trusted brand."
        aside={
          <ButtonLink href="/shop" variant="outline" size="sm" glyph>
            All equipment
          </ButtonLink>
        }
      />
      <div className="mt-10 grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-4 2xl:gap-5">
        {categories.map((c, i) => (
          <Reveal key={c.slug} delay={(i % 4) * 0.06}>
            <Link href={`/category/${c.slug}`} className="group/tile relative block aspect-[3/4] overflow-hidden rounded-[var(--radius-card)] bg-stone">
              <Image
                src={c.image}
                alt=""
                fill
                sizes="(min-width: 1024px) 24vw, 48vw"
                className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-soft)] group-hover/tile:scale-105"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgba(17,17,17,0.6))]" />
              <div className="absolute inset-x-4 bottom-4 flex items-end justify-between text-white">
                <div>
                  <p className="text-[12px] font-medium uppercase tracking-[0.14em]">{c.name}</p>
                  <p className="mt-1 text-[11px] text-white/75">{c._count.products} products</p>
                </div>
                <ArrowCircle tone="light" className="group-hover/tile:border-accent-deep group-hover/tile:bg-accent-deep group-hover/tile:[&>svg]:rotate-45" />
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function ConfigureSection() {
  return (
    <section className="container-x py-24 sm:py-32">
      <div className="grid items-stretch gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <Reveal>
          <div className="relative aspect-[4/3.4] overflow-hidden rounded-[var(--radius-card)] bg-stone lg:aspect-auto lg:h-full lg:min-h-[560px]">
            <Image src={media.configure.src} alt={media.configure.alt} fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
            <div className="glass absolute bottom-5 left-5 w-[min(300px,calc(100%-2.5rem))] rounded-2xl p-5 sm:bottom-8 sm:left-8">
              <p className="flex items-center gap-2 text-[11px] text-ink-soft">
                <span aria-hidden className="size-[5px] rounded-full bg-accent" /> Free gym planning
              </p>
              <p className="mt-10 text-[22px] font-light tracking-tightish">Let’s plan it together.</p>
              <p className="mt-1.5 text-[12px] leading-relaxed text-ink-soft">
                A specialist reviews your space and goals, then recommends the right Toorx equipment for it.
              </p>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="flex flex-col justify-between gap-12 py-2">
          <div className="space-y-6">
            <Eyebrow>Build your gym</Eyebrow>
            <TwoTone lead="Build your gym" rest="around the way you train." />
          </div>
          <div className="space-y-8">
            <ol className="divide-y divide-line border-y border-line">
              {[
                ["01", "Tell us about your space", "Room size, flooring, goals and who will train there."],
                ["02", "Get a tailored plan", "A Toorx equipment shortlist and layout within two working days."],
                ["03", "Delivered and installed", "Our team delivers, assembles and sets up every machine."],
              ].map(([n, t, d]) => (
                <li key={n} className="grid grid-cols-[2.5rem_1fr] gap-4 py-5">
                  <span className="text-[12px] text-subtle tabular-nums">{n}</span>
                  <div>
                    <p className="text-[14px]">{t}</p>
                    <p className="mt-1 text-[13px] text-subtle">{d}</p>
                  </div>
                </li>
              ))}
            </ol>
            <ButtonLink href="/consultation" glyph>
              Start your setup
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function ToorxSection({ productCount, categoryCount }: { productCount: number; categoryCount: number }) {
  const pillars = [
    { n: "The full range", t: "Treadmills, exercise bikes, indoor cycles, ellipticals, rowers, multi-gyms and strength equipment." },
    { n: "Built to perform", t: "Quiet drives, solid frames and smart consoles, from compact home models to commercial grade." },
    { n: "Backed by UNI sports", t: "Expert advice, delivery and installation, and after-sales support from our own team." },
  ];
  return (
    <section id="toorx" className="relative scroll-mt-20 overflow-hidden border-y border-line bg-stone">
      <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 size-[520px] rounded-full bg-accent/10 blur-[120px]" />
      <div className="container-x relative grid gap-14 py-24 sm:py-32 lg:grid-cols-2 lg:gap-20">
        <Reveal className="space-y-8">
          <Eyebrow>Featured brand</Eyebrow>
          <ToorxLogo className="h-12 sm:h-14" />
          <TwoTone lead="Fitness in Motion." rest="Toorx equipment for every level, from your first workout to a full commercial floor." />
          <dl className="grid grid-cols-3 gap-6 border-t border-line-strong/70 pt-8">
            {[
              [String(productCount), "Toorx models in store"],
              [String(categoryCount), "Equipment categories"],
              ["Free", "Gym planning consultation"],
            ].map(([v, l]) => (
              <div key={l}>
                <dt className="sr-only">{l}</dt>
                <dd className="text-[clamp(1.6rem,2.6vw,2.4rem)] font-light tracking-display text-accent">{v}</dd>
                <dd className="mt-1 text-[12px] text-subtle">{l}</dd>
              </div>
            ))}
          </dl>
          <ButtonLink href="/shop" glyph>
            Shop the Toorx range
          </ButtonLink>
        </Reveal>
        <div className="grid gap-6 sm:grid-cols-[1fr_1.1fr]">
          <Reveal className="relative aspect-[3/4] overflow-hidden rounded-[var(--radius-card)] bg-stone-deep sm:aspect-auto">
            <Image src={media.craft.src} alt={media.craft.alt} fill sizes="(min-width: 1024px) 24vw, 100vw" className="object-cover" />
          </Reveal>
          <div className="flex flex-col justify-end divide-y divide-line-strong/70">
            {pillars.map((p, i) => (
              <Reveal key={p.n} delay={i * 0.08} className="py-6 first:pt-0">
                <p className="text-[14px]">{p.n}</p>
                <p className="mt-2 text-[13px] leading-relaxed text-subtle">{p.t}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function SpaceTile({ item, className }: { item: (typeof media.spaces)[number]; className?: string }) {
  return (
    <Reveal className={className}>
      <figure className="group/space relative h-full min-h-[260px] overflow-hidden rounded-[var(--radius-card)] bg-stone">
        <Image
          src={item.src}
          alt={item.alt}
          fill
          sizes="(min-width: 1024px) 33vw, 100vw"
          className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-soft)] group-hover/space:scale-[1.04]"
        />
        <figcaption className="absolute bottom-4 left-4 rounded-full bg-black/70 px-3 text-white py-1.5 text-[11px] backdrop-blur">{item.caption}</figcaption>
      </figure>
    </Reveal>
  );
}

export function SpacesGrid() {
  const [a, b, c, d, e, f] = media.spaces;
  return (
    <section id="spaces" className="container-x scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto max-w-2xl space-y-4 text-center">
        <Eyebrow className="justify-center">Every space</Eyebrow>
        <TwoTone lead="From garage gyms to commercial floors," rest="Toorx equipment for every space." size="title" className="text-[clamp(1.5rem,2.4vw,2.1rem)]" />
      </div>
      <div className="mt-12 grid auto-rows-[260px] gap-2.5 sm:gap-4 md:grid-cols-3 md:auto-rows-[300px]">
        <SpaceTile item={a} className="md:row-span-2" />
        <SpaceTile item={b} />
        <SpaceTile item={c} className="md:row-span-2" />
        <SpaceTile item={d} />
        <SpaceTile item={e} className="md:col-span-2" />
        <SpaceTile item={f} />
      </div>
    </section>
  );
}

export function TrustBar() {
  const items = [
    { icon: Truck, t: "Delivery & installation", d: "Delivered, assembled and set up where you train." },
    { icon: ShieldCheck, t: "Manufacturer warranty", d: "Every Toorx machine is covered by its warranty." },
    ...(site.enquiryMode
      ? [
          { icon: MessageSquareText, t: "Quick quotes", d: "Send an enquiry and we reply within one working day." },
          { icon: Wrench, t: "After-sales service", d: "Servicing and support from our own team." },
        ]
      : [
          { icon: RotateCcw, t: "30-day returns", d: "Live with it. If it isn’t right, we collect it." },
          { icon: Lock, t: "Secure checkout", d: "Encrypted payments. We never store card details." },
        ]),
  ];
  return (
    <section className="container-x pb-24">
      <div className="grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {items.map(({ icon: Icon, t, d }) => (
          <div key={t} className="space-y-3 bg-canvas p-7">
            <Icon className="size-5 text-accent" strokeWidth={1.25} />
            <p className="text-[14px]">{t}</p>
            <p className="text-[12.5px] leading-relaxed text-subtle">{d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
