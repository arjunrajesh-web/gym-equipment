import { ArrowDown, ArrowRight, ArrowUpRight, type LucideProps } from "lucide-react";
import { cn } from "@/lib/utils";

// One place to change the site's arrow style.
const icons = { "up-right": ArrowUpRight, right: ArrowRight, down: ArrowDown };

type Direction = keyof typeof icons;

/** Inline arrow icon, sized to the surrounding text. */
export function Arrow({ direction = "up-right", className, ...props }: { direction?: Direction } & LucideProps) {
  const Icon = icons[direction];
  return <Icon aria-hidden strokeWidth={2} className={cn("inline-block size-[1.05em] shrink-0", className)} {...props} />;
}

/**
 * Arrow in a round button. `group` is the hover group of the parent link
 * (e.g. "card"), so the circle fills red when the whole card is hovered.
 */
export function ArrowCircle({
  tone = "default",
  className,
}: {
  tone?: "default" | "light";
  className?: string;
}) {
  return (
    <span
      aria-hidden
      className={cn(
        "grid size-8 shrink-0 place-items-center rounded-full border transition-[background-color,border-color,color] duration-300",
        tone === "light" ? "border-white/40 bg-black/20 text-white backdrop-blur-sm" : "border-line-strong text-ink",
        className,
      )}
    >
      <ArrowUpRight strokeWidth={2} className="size-4 transition-transform duration-300" />
    </span>
  );
}
