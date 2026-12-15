import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Eyebrow({ children, className, light }: { children: ReactNode; className?: string; light?: boolean }) {
  return (
    <p className={cn("flex items-center gap-2 text-[11.5px] font-medium tracking-wide", light ? "text-white/85" : "text-ink", className)}>
      <span aria-hidden className={cn("size-[5px] rounded-full", "bg-accent")} />
      {children}
    </p>
  );
}

const sizes = {
  display: "text-display tracking-display font-light",
  headline: "text-headline tracking-display font-light",
  title: "text-title tracking-tightish font-light",
};

/** Two-tone heading: first clause in ink, continuation in muted grey. */
export function TwoTone({
  lead,
  rest,
  as: Tag = "h2",
  size = "headline",
  className,
  light,
}: {
  lead: ReactNode;
  rest?: ReactNode;
  as?: ElementType;
  size?: keyof typeof sizes;
  className?: string;
  light?: boolean;
}) {
  return (
    <Tag className={cn(sizes[size], "text-balance", light ? "text-white" : "text-ink", className)}>
      {lead}
      {rest && (
        <>
          {" "}
          <span className={light ? "text-white/60" : "text-mute"}>{rest}</span>
        </>
      )}
    </Tag>
  );
}

export function SectionHeader({
  eyebrow,
  lead,
  rest,
  aside,
  className,
}: {
  eyebrow?: ReactNode;
  lead: ReactNode;
  rest?: ReactNode;
  aside?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-6 md:flex-row md:items-end md:justify-between", className)}>
      <div className="max-w-2xl space-y-3">
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <TwoTone lead={lead} rest={rest} size="title" className="text-[clamp(1.5rem,2.4vw,2.1rem)]" />
      </div>
      {aside}
    </div>
  );
}
