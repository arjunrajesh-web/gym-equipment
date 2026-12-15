import Link from "next/link";
import { Lock } from "lucide-react";
import { site } from "@/config/site";
import { Logo, ToorxLogo } from "./logo";

export function Footer() {
  return (
    <footer className="relative mt-auto overflow-hidden bg-stone">
      <div className="container-x pt-20 pb-10">
        <div className="grid gap-14 lg:grid-cols-[1.1fr_1.6fr]">
          <div className="space-y-6">
            <Logo imageClassName="h-14" />
            <p className="max-w-md text-[clamp(1.5rem,2.3vw,2rem)] font-light leading-[1.15] tracking-tightish">
              Home of Toorx fitness equipment.{" "}
              <span className="text-mute">Delivered, installed and supported by UNI sports.</span>
            </p>
            <div className="flex items-center gap-3 text-[11.5px] text-subtle">
              <span>Featured brand</span>
              <ToorxLogo className="h-5" />
            </div>
            <div className="flex flex-wrap gap-x-8 gap-y-2 text-[13px] text-subtle">
              <a href={`mailto:${site.email}`} className="hover:text-ink">
                {site.email}
              </a>
              <a href={`tel:${site.phone.replace(/[^+\d]/g, "")}`} className="hover:text-ink">
                {site.phone}
              </a>
            </div>
            <p className="text-[13px] text-subtle">{site.address}</p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
            {Object.entries(site.footer).map(([title, links]) => (
              <div key={title} className="space-y-4">
                <p className="text-[11.5px] text-subtle">{title}</p>
                <ul className="space-y-2.5">
                  {links
                    .filter((l) => !(site.enquiryMode && (site.orderOnlyLinks as readonly string[]).includes(l.href)))
                    .map((l) => (
                    <li key={l.label}>
                      <Link href={l.href} className="text-[13px] text-ink-soft transition-colors hover:text-ink">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-line-strong/70 pt-6 text-[12px] text-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.legalName}. All rights reserved.
          </p>
          <p className="flex items-center gap-2">
            <Lock className="size-3.5" strokeWidth={1.5} />
            {site.enquiryMode
              ? "Expert advice · Delivery & installation · Manufacturer warranty"
              : "Secure, encrypted checkout · 30-day returns · Manufacturer warranty"}
          </p>
        </div>
      </div>
    </footer>
  );
}
