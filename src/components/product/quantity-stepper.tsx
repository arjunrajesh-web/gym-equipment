"use client";

import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export function QuantityStepper({
  value,
  max,
  onChange,
  size = "md",
  label,
}: {
  value: number;
  max: number;
  onChange: (value: number) => void;
  size?: "sm" | "md";
  label: string;
}) {
  const btn = cn("grid place-items-center rounded-full transition-colors hover:bg-stone disabled:opacity-30", size === "sm" ? "size-7" : "size-9");
  return (
    <div className={cn("inline-flex items-center rounded-full border border-line-strong", size === "sm" ? "h-8 px-0.5" : "h-11 px-1")}>
      <button type="button" className={btn} onClick={() => onChange(value - 1)} disabled={value <= 1} aria-label={`Decrease quantity of ${label}`}>
        <Minus className="size-3.5" strokeWidth={1.5} />
      </button>
      <span className={cn("text-center tabular-nums", size === "sm" ? "w-6 text-[12px]" : "w-8 text-[14px]")} aria-live="polite">
        {value}
      </span>
      <button type="button" className={btn} onClick={() => onChange(value + 1)} disabled={value >= max} aria-label={`Increase quantity of ${label}`}>
        <Plus className="size-3.5" strokeWidth={1.5} />
      </button>
    </div>
  );
}
