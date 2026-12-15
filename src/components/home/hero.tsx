import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { media } from "@/config/media";
import { ButtonLink } from "@/components/ui/button";
import { ToorxLogo } from "@/components/layout/logo";

export function Hero() {
  return (
    <section>
      <div className="relative h-svh min-h-[560px] overflow-hidden bg-stone-deep">
        <Image
          src={media.hero.src}
          alt={media.hero.alt}
          fill
          priority
          sizes="100vw"
          quality={80}
          className="animate-[hero-zoom_14s_ease-out_both] object-cover"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.5)_0%,rgba(0,0,0,0.05)_30%,rgba(0,0,0,0.15)_50%,rgba(0,0,0,0.8)_100%)]" />

        <div className="container-x absolute inset-x-0 bottom-0 flex items-end justify-between gap-10 pb-10 sm:pb-14">
          <div className="max-w-2xl animate-fade-in space-y-6 text-white [animation-delay:200ms]">
            <div className="flex items-center gap-3 text-[11.5px] font-medium uppercase tracking-[0.2em] text-white/70">
              <span aria-hidden className="h-px w-8 bg-accent" />
              Home of
              <ToorxLogo className="h-5" />
            </div>
            <h1 className="text-display font-light tracking-display text-balance">
              Gym-grade equipment, <span className="text-accent">built to move you.</span>
            </h1>
            <p className="max-w-md text-[14px] leading-relaxed text-white/80">
              Toorx treadmills, bikes, ellipticals, rowers and strength systems for home and commercial gyms, delivered,
              installed and supported by UNI sports.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <ButtonLink href="/shop" glyph size="lg">
                Shop Toorx
              </ButtonLink>
              <ButtonLink
                href="/consultation"
                variant="outline"
                size="lg"
                className="border-white/40 text-white hover:border-white"
              >
                Plan your gym
              </ButtonLink>
            </div>
          </div>
          <a href="#collection" className="hidden items-center gap-2 text-[12px] text-white/80 hover:text-white md:flex">
            Scroll down <ArrowDown className="size-3.5 animate-bounce" strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </section>
  );
}
