import Image from "next/image";
import type { ReactNode } from "react";
import { Eyebrow, TwoTone } from "@/components/ui/typography";

export function AuthShell({ eyebrow, lead, rest, image, children }: { eyebrow: string; lead: string; rest: string; image: string; children: ReactNode }) {
  return (
    <div className="grid flex-1 gap-4 p-2.5 sm:p-3 lg:grid-cols-2">
      <div className="relative hidden overflow-hidden rounded-[var(--radius-frame)] bg-stone lg:block">
        <Image src={image} alt="" fill sizes="50vw" className="object-cover" priority />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_50%,rgba(17,17,17,0.5))]" />
        <p className="absolute bottom-10 left-10 max-w-sm text-[22px] font-light leading-snug tracking-tightish text-white">
          Members get order tracking, saved addresses, wishlists and priority consultations.
        </p>
      </div>
      <div className="flex items-center justify-center px-3 py-14">
        <div className="w-full max-w-sm space-y-10">
          <div className="space-y-4">
            <Eyebrow>{eyebrow}</Eyebrow>
            <TwoTone as="h1" lead={lead} rest={rest} size="title" className="text-[clamp(1.8rem,3vw,2.4rem)]" />
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}
