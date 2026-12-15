import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { formatPrice } from "@/lib/format";

export function Price({ amount, compareAt, className }: { amount: number; compareAt?: number | null; className?: string }) {
  return (
    <span className={cn("inline-flex items-baseline gap-2 tabular-nums", className)}>
      <span>{formatPrice(amount)}</span>
      {compareAt && compareAt > amount ? (
        <s className="text-subtle text-[0.88em]">
          <span className="sr-only">Was </span>
          {formatPrice(compareAt)}
        </s>
      ) : null}
    </span>
  );
}

export function Stars({ rating, className }: { rating: number; className?: string }) {
  const rounded = Math.round(rating * 2) / 2;
  return (
    <span className={cn("inline-flex items-center gap-0.5 text-ink", className)} aria-label={`${rating.toFixed(1)} out of 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} viewBox="0 0 20 20" className="size-3" aria-hidden>
          <defs>
            <linearGradient id={`half-${i}`}>
              <stop offset="50%" stopColor="currentColor" />
              <stop offset="50%" stopColor="var(--color-line-strong)" />
            </linearGradient>
          </defs>
          <path
            d="M10 1.5l2.6 5.5 6 .7-4.5 4.1 1.2 5.9L10 14.8l-5.3 2.9 1.2-5.9L1.4 7.7l6-.7z"
            fill={rounded >= i ? "currentColor" : rounded >= i - 0.5 ? `url(#half-${i})` : "var(--color-line-strong)"}
          />
        </svg>
      ))}
    </span>
  );
}

export function Badge({ children, className, tone = "default" }: { children: ReactNode; className?: string; tone?: "default" | "dark" | "outline" }) {
  return (
    <span
      className={cn(
        "inline-flex h-6 items-center rounded-full px-2.5 text-[11px] font-medium",
        tone === "default" && "bg-stone text-ink",
        tone === "dark" && "bg-accent-deep text-white",
        tone === "outline" && "border border-line-strong text-ink-soft",
        className,
      )}
    >
      {children}
    </span>
  );
}

export const useTypeLabel: Record<string, string> = {
  HOME: "Home use",
  STUDIO: "Commercial use",
  BOTH: "Home & commercial",
};

export function EmptyState({ title, body, action }: { title: string; body?: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 rounded-[var(--radius-card)] border border-dashed border-line-strong px-6 py-20 text-center">
      <p className="text-title font-light tracking-tightish">{title}</p>
      {body && <p className="max-w-sm text-subtle">{body}</p>}
      {action}
    </div>
  );
}
