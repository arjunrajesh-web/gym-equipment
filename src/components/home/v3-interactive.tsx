"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Arrow } from "@/components/ui/arrow";

/* ── Shared ─────────────────────────────────────────────────────────── */

/** Square arrow chip used inside V3 buttons. */
export function ChipArrow({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "grid size-8 place-items-center rounded-md bg-accent-deep text-white transition-transform duration-300 group-hover/btn:translate-x-0.5",
        className,
      )}
    >
      <ArrowRight className="size-4" strokeWidth={2} />
    </span>
  );
}

/** Tracks a horizontal scroller: which card is first in view, plus prev/next helpers. */
function useCarousel() {
  const ref = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [edges, setEdges] = useState({ start: true, end: false });

  const update = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const items = Array.from(el.children) as HTMLElement[];
    const left = el.scrollLeft;
    let nearest = 0;
    items.forEach((item, i) => {
      if (Math.abs(item.offsetLeft - items[0].offsetLeft - left) < Math.abs(items[nearest].offsetLeft - items[0].offsetLeft - left)) nearest = i;
    });
    setIndex(nearest);
    setEdges({ start: left <= 4, end: left + el.clientWidth >= el.scrollWidth - 4 });
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  const goTo = useCallback((i: number) => {
    const el = ref.current;
    if (!el) return;
    const items = Array.from(el.children) as HTMLElement[];
    const target = items[Math.max(0, Math.min(items.length - 1, i))];
    if (!target) return;
    el.scrollTo({ left: target.offsetLeft - items[0].offsetLeft, behavior: "smooth" });
  }, []);

  return { ref, index, edges, goTo, update };
}

function NavButton({ dir, disabled, onClick, light }: { dir: "prev" | "next"; disabled: boolean; onClick: () => void; light?: boolean }) {
  const Icon = dir === "prev" ? ArrowLeft : ArrowRight;
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={dir === "prev" ? "Previous" : "Next"}
      className={cn(
        "grid size-11 place-items-center rounded-full border transition-colors hover:border-accent-deep hover:bg-accent-deep hover:text-white disabled:pointer-events-none disabled:opacity-35",
        light ? "border-neutral-300 text-neutral-950" : "border-line-strong text-ink",
      )}
    >
      <Icon className="size-4" strokeWidth={2} />
    </button>
  );
}

/* ── Services carousel ──────────────────────────────────────────────── */

export type V3Service = { prefix: string; name: string; body: string; href: string; image: { src: string; alt: string } };

export function V3ServiceCarousel({ services, light }: { services: V3Service[]; light?: boolean }) {
  const { ref, index, edges, goTo } = useCarousel();

  return (
    <div>
      <div
        ref={ref}
        className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-5 px-5 sm:gap-4 sm:scroll-px-8 sm:px-8 lg:scroll-px-12 lg:px-12 2xl:scroll-px-16 2xl:px-16"
      >
        {services.map((s) => (
          <Link
            key={s.name}
            href={s.href}
            className="group/svc relative aspect-[4/5] w-[78%] shrink-0 snap-start overflow-hidden rounded-xl bg-stone-deep sm:w-[46%] lg:w-[31%] 2xl:w-[24%]"
          >
            <Image
              src={s.image.src}
              alt={s.image.alt}
              fill
              sizes="(min-width: 1024px) 31vw, 78vw"
              className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-soft)] group-hover/svc:scale-105"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.1)_30%,rgba(0,0,0,0.85))]" />
            <Arrow className="absolute right-5 top-5 size-6 text-white transition-transform duration-300 group-hover/svc:-translate-y-0.5 group-hover/svc:translate-x-0.5 group-hover/svc:text-accent" />
            <div className="absolute inset-x-5 bottom-5 sm:inset-x-7 sm:bottom-7">
              <h3 className="font-wide text-[clamp(1.35rem,2vw,1.9rem)] font-normal uppercase leading-[1.02] text-white">
                <span className="text-accent">{s.prefix}</span>
                <br />
                {s.name}
              </h3>
              <p className="mt-0 grid max-w-xs grid-rows-[0fr] text-[13px] leading-relaxed text-white/75 transition-[grid-template-rows,margin] duration-500 ease-[var(--ease-soft)] group-hover/svc:mt-3 group-hover/svc:grid-rows-[1fr] group-focus-visible/svc:mt-3 group-focus-visible/svc:grid-rows-[1fr]">
                <span className="overflow-hidden">{s.body}</span>
              </p>
            </div>
          </Link>
        ))}
      </div>

      <div className="container-x mt-8 flex items-center justify-between">
        <div className="flex gap-1.5">
          {services.map((s, i) => (
            <button
              key={s.name}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Show ${s.prefix} ${s.name}`}
              aria-current={i === index}
              className={cn("h-1.5 rounded-full transition-all duration-300", i === index ? "w-6 bg-accent-deep" : light ? "w-1.5 bg-neutral-300 hover:bg-neutral-500" : "w-1.5 bg-line-strong hover:bg-mute")}
            />
          ))}
        </div>
        <div className="flex gap-2">
          <NavButton light={light} dir="prev" disabled={edges.start} onClick={() => goTo(index - 1)} />
          <NavButton light={light} dir="next" disabled={edges.end} onClick={() => goTo(index + 1)} />
        </div>
      </div>
    </div>
  );
}

/* ── Machines browser (tabs + rail) ─────────────────────────────────── */

export type V3Machine = {
  slug: string;
  name: string;
  modelCode: string;
  categorySlug: string;
  isNew: boolean;
  image: { url: string; alt: string } | null;
};

export function V3MachinesBrowser({ tabs, machines }: { tabs: { slug: string; name: string }[]; machines: V3Machine[] }) {
  const [active, setActive] = useState("all");
  const { ref, edges, update } = useCarousel();
  const list = active === "all" ? machines : machines.filter((m) => m.categorySlug === active);

  useEffect(() => {
    ref.current?.scrollTo({ left: 0 });
    update();
  }, [active, ref, update]);

  return (
    <div>
      <div className="container-x">
        <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 py-1" aria-label="Filter machines by category" role="group">
          {[{ slug: "all", name: "All" }, ...tabs].map((t) => (
            <button
              key={t.slug}
              type="button"
              aria-pressed={active === t.slug}
              onClick={() => setActive(t.slug)}
              className={cn(
                "shrink-0 rounded-lg border px-4 py-2 text-[12.5px] transition-colors",
                active === t.slug
                  ? "border-accent-deep bg-accent-deep text-white"
                  : "border-neutral-300 bg-white text-neutral-700 hover:border-neutral-950 hover:text-neutral-950",
              )}
            >
              {t.name}
            </button>
          ))}
        </div>
      </div>

      <div
        ref={ref}
        className="no-scrollbar mt-6 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-5 px-5 sm:gap-4 sm:scroll-px-8 sm:px-8 lg:scroll-px-12 lg:px-12 2xl:scroll-px-16 2xl:px-16"
      >
        {list.map((m) => (
          <article
            key={m.slug}
            className="group/m relative w-[72%] shrink-0 snap-start overflow-hidden rounded-xl border border-neutral-200 bg-white transition-[border-color,box-shadow] hover:border-neutral-300 hover:shadow-[0_18px_40px_-24px_rgba(0,0,0,0.35)] sm:w-[40%] lg:w-[23.5%] 2xl:w-[18.5%]"
          >
            <div className="relative aspect-square overflow-hidden bg-neutral-200">
              {m.image && (
                <Image
                  src={m.image.url}
                  alt={m.image.alt}
                  fill
                  sizes="(min-width: 1024px) 24vw, 72vw"
                  className="object-cover transition-transform duration-700 ease-[var(--ease-soft)] group-hover/m:scale-105"
                />
              )}
              {m.isNew && (
                <span className="absolute left-3 top-3 rounded-md bg-black px-2 py-0.5 text-[10.5px] font-medium uppercase tracking-wider text-white">
                  New
                </span>
              )}
              <Link
                href={`/product/${m.slug}#enquire`}
                className="absolute right-3 top-3 z-10 rounded-md bg-accent-deep px-2.5 py-1 text-[11px] font-medium text-white transition-colors hover:bg-accent-dark"
              >
                Enquire
              </Link>
            </div>
            <div className="flex items-end justify-between gap-3 p-4">
              <div className="min-w-0">
                <h3 className="font-wide truncate text-[13px] font-normal uppercase tracking-wide">
                  <Link href={`/product/${m.slug}`} className="after:absolute after:inset-0">
                    {m.name}
                  </Link>
                </h3>
                <p className="mt-1 text-[11.5px] text-neutral-500">Toorx · {m.modelCode}</p>
              </div>
              <Arrow className="size-4 text-neutral-400 transition-colors group-hover/m:text-accent-deep" />
            </div>
          </article>
        ))}
      </div>

      <div className="container-x mt-10 flex items-center justify-between gap-4">
        <Link
          href={active === "all" ? "/shop" : `/category/${active}`}
          className="group/btn inline-flex h-12 items-center gap-4 rounded-lg bg-black pl-5 pr-2 text-[13px] text-white transition-colors hover:bg-neutral-800"
        >
          {active === "all" ? "View all machines" : `View all ${tabs.find((t) => t.slug === active)?.name ?? ""}`}
          <ChipArrow />
        </Link>
        <div className="hidden gap-2 sm:flex">
          <NavButton light dir="prev" disabled={edges.start} onClick={() => ref.current?.scrollBy({ left: -ref.current.clientWidth * 0.8, behavior: "smooth" })} />
          <NavButton light dir="next" disabled={edges.end} onClick={() => ref.current?.scrollBy({ left: ref.current.clientWidth * 0.8, behavior: "smooth" })} />
        </div>
      </div>
    </div>
  );
}
