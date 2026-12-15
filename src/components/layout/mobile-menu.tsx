"use client";

import Link from "next/link";
import { X } from "lucide-react";
import { site } from "@/config/site";
import { ButtonLink } from "@/components/ui/button";
import { Sheet } from "./sheet";
import { Logo } from "./logo";

export function MobileMenu({
  open,
  onClose,
  user,
}: {
  open: boolean;
  onClose: () => void;
  user: { name: string; role: string } | null;
}) {
  return (
    <Sheet open={open} onClose={onClose} label="Menu">
      <div className="flex h-16 items-center justify-between border-b border-line px-6">
        <Logo />
        <button onClick={onClose} className="grid size-10 place-items-center rounded-full hover:bg-stone" aria-label="Close menu">
          <X className="size-5" strokeWidth={1.25} />
        </button>
      </div>
      <nav className="flex flex-1 flex-col gap-1 overflow-y-auto px-6 py-8" aria-label="Mobile">
        {[{ label: "All equipment", href: "/shop" }, ...site.nav.slice(1), ...(site.enquiryMode ? [] : [{ label: "Track an order", href: "/track" }])].map((item) => (
          <Link key={item.label} href={item.href} onClick={onClose} className="py-2 text-[28px] font-light tracking-display">
            {item.label}
          </Link>
        ))}
        <div className="mt-8 grid grid-cols-2 gap-2 text-[13px] text-subtle">
          {site.footer.Equipment.map((l) => (
            <Link key={l.href} href={l.href} onClick={onClose} className="py-1.5 hover:text-ink">
              {l.label}
            </Link>
          ))}
        </div>
      </nav>
      <div className="flex gap-2 border-t border-line p-6">
        <ButtonLink href="/consultation" glyph onClick={onClose} className="flex-1">
          Book a consultation
        </ButtonLink>
        <ButtonLink href={user ? "/account" : "/login"} variant="outline" onClick={onClose}>
          {user ? "Account" : "Sign in"}
        </ButtonLink>
      </div>
    </Sheet>
  );
}
