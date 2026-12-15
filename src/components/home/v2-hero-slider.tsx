"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/button";
import { Arrow } from "@/components/ui/arrow";

export type HeroSlide = {
  image: string;
  alt: string;
  eyebrow: string;
  title: string;
  accent: string;
  text: string;
  primary: { href: string; label: string };
  secondary: { href: string; label: string };
};

const DURATION = 7000;

export function V2HeroSlider({ slides }: { slides: HeroSlide[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const autoplay = !paused && !reduce && slides.length > 1;

  useEffect(() => {
    if (!autoplay) return;
    const id = window.setTimeout(() => setIndex((i) => (i + 1) % slides.length), DURATION);
    return () => window.clearTimeout(id);
  }, [index, autoplay, slides.length]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured"
      className="relative h-svh min-h-[600px] overflow-hidden bg-stone-deep"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {slides.map((s, i) => {
        const active = i === index;
        return (
          <div
            key={s.title}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${slides.length}`}
            aria-hidden={!active}
            inert={!active}
            className={cn(
              "absolute inset-0 transition-opacity duration-[1.2s] ease-[var(--ease-soft)]",
              active ? "opacity-100" : "pointer-events-none opacity-0",
            )}
          >
            <Image
              src={s.image}
              alt={s.alt}
              fill
              priority={i === 0}
              sizes="100vw"
              quality={80}
              className={cn("object-cover transition-transform duration-[9s] ease-out", active ? "scale-100" : "scale-[1.06]")}
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.5)_0%,rgba(0,0,0,0.1)_28%,rgba(0,0,0,0.25)_55%,rgba(0,0,0,0.85)_100%)]" />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.7)_0%,rgba(0,0,0,0.35)_40%,transparent_70%)]" />

            <div className="container-x absolute inset-x-0 bottom-0 pb-24 sm:pb-28">
              <div
                className={cn(
                  "max-w-2xl text-white transition-[opacity,transform] delay-300 duration-1000 ease-[var(--ease-soft)]",
                  active ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0",
                )}
              >
                <p className="text-[11px] uppercase tracking-[0.24em] text-white/70">{s.eyebrow}</p>
                <h2 className="mt-5 text-[clamp(2.6rem,6vw,5.6rem)] font-medium leading-[0.98] tracking-[-0.045em]">
                  {s.title} <span className="text-accent">{s.accent}</span>
                </h2>
                <p className="mt-6 max-w-md text-[14.5px] leading-relaxed text-white/75">{s.text}</p>
                <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
                  <ButtonLink href={s.primary.href} size="lg" glyph>
                    {s.primary.label}
                  </ButtonLink>
                  <Link
                    href={s.secondary.href}
                    className="group/l inline-flex items-center gap-1.5 border-b border-white/40 pb-1 text-[13.5px] text-white transition-colors hover:border-white"
                  >
                    {s.secondary.label}
                    <Arrow className="transition-transform duration-300 group-hover/l:translate-x-0.5 group-hover/l:-translate-y-0.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {slides.length > 1 && (
        <div className="container-x absolute inset-x-0 bottom-0 pb-8 sm:pb-10">
          <div className="flex items-center gap-5 text-white">
            <span className="text-[11px] tabular-nums tracking-[0.18em] text-white/80">
              {String(index + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
            </span>
            <div className="flex flex-1 gap-2 sm:max-w-xs">
              {slides.map((s, i) => (
                <button
                  key={s.title}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Show slide ${i + 1}`}
                  aria-current={i === index}
                  className="group/dot relative h-6 flex-1"
                >
                  <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-white/25 transition-colors group-hover/dot:bg-white/50" />
                  <span
                    key={i === index ? `active-${index}` : "idle"}
                    className={cn(
                      "absolute left-0 top-1/2 h-px -translate-y-1/2 bg-white",
                      i < index && "w-full",
                      i > index && "w-0",
                      i === index && (autoplay ? "w-0 animate-[hero-progress_7s_linear_forwards]" : "w-full"),
                    )}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
