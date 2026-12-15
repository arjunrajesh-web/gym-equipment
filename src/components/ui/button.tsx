import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { Arrow } from "./arrow";

type Variant = "solid" | "outline" | "light" | "ghost";
type Size = "sm" | "md" | "lg";

export function buttonClasses({
  variant = "solid",
  size = "md",
  className,
}: { variant?: Variant; size?: Size; className?: string } = {}) {
  return cn(
    "group/btn inline-flex select-none items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap",
    "transition-[background-color,color,border-color,transform,opacity] duration-300 ease-[var(--ease-soft)]",
    "disabled:pointer-events-none disabled:opacity-40 active:scale-[0.98]",
    size === "sm" && "h-8 px-3.5 text-[12px]",
    size === "md" && "h-10 px-5 text-[13px]",
    size === "lg" && "h-12 px-7 text-[14px]",
    variant === "solid" && "bg-accent-deep text-white hover:bg-accent-dark",
    variant === "outline" && "border border-line-strong text-ink hover:border-accent hover:text-accent",
    variant === "light" && "bg-white text-black hover:bg-white/85",
    variant === "ghost" && "text-ink hover:bg-stone",
    className,
  );
}

/** The arrow used on pill CTAs (see components/ui/arrow.tsx to change the style). */
export function CtaGlyph({ className }: { className?: string }) {
  return (
    <Arrow
      className={cn(
        "-mr-0.5 transition-transform duration-300 ease-[var(--ease-soft)] group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5",
        className,
      )}
    />
  );
}

type ButtonProps = ComponentProps<"button"> & { variant?: Variant; size?: Size; glyph?: boolean };

export function Button({ variant, size, glyph, className, children, ...props }: ButtonProps) {
  return (
    <button className={buttonClasses({ variant, size, className })} {...props}>
      {children}
      {glyph && <CtaGlyph />}
    </button>
  );
}

type ButtonLinkProps = ComponentProps<typeof Link> & { variant?: Variant; size?: Size; glyph?: boolean };

export function ButtonLink({ variant, size, glyph, className, children, ...props }: ButtonLinkProps) {
  return (
    <Link className={buttonClasses({ variant, size, className })} {...props}>
      {children}
      {glyph && <CtaGlyph />}
    </Link>
  );
}
