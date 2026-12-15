import type { Metadata } from "next";
import Image from "next/image";
import { media } from "@/config/media";
import { site } from "@/config/site";
import { getFocuses } from "@/lib/catalog";
import { ConsultationForm } from "@/components/consultation-form";
import { Eyebrow, TwoTone } from "@/components/ui/typography";

export const metadata: Metadata = {
  title: "Book a consultation",
  description: "Plan a home or commercial gym with a UNI sports specialist — Toorx equipment, layout and installation.",
};

export default async function ConsultationPage() {
  const focuses = await getFocuses();
  return (
    <div className="container-x py-12 sm:py-16">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div className="space-y-10">
          <div className="space-y-5">
            <Eyebrow>Free gym planning</Eyebrow>
            <TwoTone as="h1" lead="Plan your gym" rest="around the way you train." />
            <p className="max-w-md text-subtle">
              Share a few details about your space. A UNI sports specialist will recommend the right Toorx equipment and a
              layout that fits, then arrange delivery and installation when you’re ready.
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-card)] bg-stone">
            <Image src={media.configure.src} alt={media.configure.alt} fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
            <div className="glass absolute bottom-5 left-5 rounded-2xl px-4 py-3 text-[12px] text-white/85">
              Prefer to talk now? {site.phone}
            </div>
          </div>
        </div>
        <ConsultationForm focuses={focuses.map((f) => f.name)} />
      </div>
    </div>
  );
}
