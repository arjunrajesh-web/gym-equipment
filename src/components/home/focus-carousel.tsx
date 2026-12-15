"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ArrowCircle } from "@/components/ui/arrow";

type FocusItem = { slug: string; name: string; description: string; image: string };

export function FocusCarousel({ items }: { items: FocusItem[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () => {
      const max = el.scrollWidth - el.clientWidth;
      setProgress(max > 0 ? el.scrollLeft / max : 1);
      setCanPrev(el.scrollLeft > 4);
      setCanNext(el.scrollLeft < max - 4);
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const scrollBy = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    el.scrollBy({ left: dir * ((card?.offsetWidth ?? 300) + 16), behavior: "smooth" });
  };

  return (
    <div>
      <div className="mb-8 flex items-end justify-between gap-6">
        <div className="space-y-3">
          <p className="flex items-center gap-2 text-[11.5px] font-medium">
            <span aria-hidden className="size-[5px] rounded-full bg-accent" />
            Recommendation
          </p>
          <h2 className="text-[clamp(1.5rem,2.4vw,2.1rem)] font-light leading-tight tracking-tightish">
            Explore by training focus
          </h2>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => scrollBy(-1)}
            disabled={!canPrev}
            className="grid size-10 place-items-center rounded-full border border-line-strong transition-colors hover:border-ink disabled:opacity-30"
            aria-label="Previous"
          >
            <ArrowLeft className="size-4" strokeWidth={1.25} />
          </button>
          <button
            onClick={() => scrollBy(1)}
            disabled={!canNext}
            className="grid size-10 place-items-center rounded-full border border-line-strong transition-colors hover:border-ink disabled:opacity-30"
            aria-label="Next"
          >
            <ArrowRight className="size-4" strokeWidth={1.25} />
          </button>
        </div>
      </div>

      <div ref={track} className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 sm:-mx-8 sm:scroll-px-8 sm:px-8 lg:mx-0 lg:scroll-px-0 lg:px-0">
        {items.map((item) => (
          <Link
            key={item.slug}
            data-card
            href={`/shop?focus=${item.slug}`}
            className="group/focus w-[72vw] shrink-0 snap-start sm:w-[42vw] lg:w-[calc((100%-4rem)/4.4)]"
          >
            <div className="relative aspect-[3/4] overflow-hidden rounded-[var(--radius-card)] bg-stone">
              <Image
                src={item.image}
                alt=""
                fill
                sizes="(min-width: 1024px) 24vw, (min-width: 640px) 42vw, 72vw"
                className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-soft)] group-hover/focus:scale-105"
              />
            </div>
            <div className="flex items-start justify-between gap-3 border-b border-line py-4">
              <div>
                <p className="text-[13.5px]">{item.name}</p>
                <p className="mt-0.5 text-[12px] text-subtle">{item.description}</p>
              </div>
              <ArrowCircle className="group-hover/focus:border-accent-deep group-hover/focus:bg-accent-deep group-hover/focus:text-white group-hover/focus:[&>svg]:rotate-45" />
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-6 h-px w-full bg-line" aria-hidden>
        <div className="h-px bg-accent transition-[width] duration-300" style={{ width: `${Math.max(12, progress * 100)}%` }} />
      </div>
    </div>
  );
}
