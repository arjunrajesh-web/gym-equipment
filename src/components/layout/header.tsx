"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Search, ShoppingBag, User } from "lucide-react";
import { site } from "@/config/site";
import { cn } from "@/lib/utils";
import { cartCount, useCart } from "@/store/cart";
import { ButtonLink } from "@/components/ui/button";
import { Logo } from "./logo";
import { MobileMenu } from "./mobile-menu";
import { SearchOverlay } from "./search-overlay";

export function Header({ user }: { user: { name: string; role: string } | null }) {
  const pathname = usePathname();
  // The home page (and the retired /v1, /v2 designs) start with a full-bleed hero under a transparent header.
  const isHome = pathname === "/" || pathname === "/v1" || pathname === "/v2";
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const count = useCart((s) => (s.hydrated ? cartCount(s.lines) : 0));
  const openCart = useCart((s) => s.open);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const overlay = isHome && !scrolled && !menuOpen;
  const icon = 1.25;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-[background-color,color,border-color,padding] duration-500 ease-[var(--ease-soft)]",
          overlay
            ? "border-b border-transparent pt-3 text-white"
            : "border-b border-line/80 bg-canvas/85 text-ink backdrop-blur-xl backdrop-saturate-150",
        )}
      >
        <div className="container-x flex h-16 items-center justify-between gap-6">
          <Logo className="shrink-0" />

          <nav aria-label="Primary" className="hidden items-center gap-9 lg:flex">
            {site.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "text-[13px] transition-opacity hover:opacity-100",
                  pathname.startsWith(item.href) ? "opacity-100" : "opacity-75",
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="grid size-10 place-items-center rounded-full transition-colors hover:bg-ink/5"
              aria-label="Search"
            >
              <Search className="size-[18px]" strokeWidth={icon} />
            </button>
            <Link
              href={user ? (user.role === "ADMIN" ? "/admin" : "/account") : "/login"}
              className="hidden size-10 place-items-center rounded-full transition-colors hover:bg-ink/5 sm:grid"
              aria-label={user ? "Your account" : "Sign in"}
            >
              <User className="size-[18px]" strokeWidth={icon} />
            </Link>
            {!site.enquiryMode && (
              <button
                type="button"
                onClick={openCart}
                className="relative grid size-10 place-items-center rounded-full transition-colors hover:bg-ink/5"
                aria-label={`Cart, ${count} item${count === 1 ? "" : "s"}`}
              >
                <ShoppingBag className="size-[18px]" strokeWidth={icon} />
                {count > 0 && (
                  <span
                    className={cn(
                      "absolute right-1 top-1 grid min-w-4 place-items-center rounded-full px-1 text-[9.5px] font-medium leading-4",
                      "bg-accent text-white",
                    )}
                  >
                    {count}
                  </span>
                )}
              </button>
            )}
            <ButtonLink
              href="/consultation"
              size="sm"
              glyph
              variant="solid"
              className="ml-2 hidden md:inline-flex"
            >
              Book a consultation
            </ButtonLink>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="grid size-10 place-items-center rounded-full transition-colors hover:bg-ink/5 lg:hidden"
              aria-label="Open menu"
              aria-expanded={menuOpen}
            >
              <Menu className="size-5" strokeWidth={icon} />
            </button>
          </div>
        </div>
      </header>
      {!isHome && <div aria-hidden className="h-16 shrink-0" />}
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} user={user} />
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
