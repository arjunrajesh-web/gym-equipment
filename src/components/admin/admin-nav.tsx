"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Inbox, LayoutGrid, MessageSquare, Package, ShoppingBag, Store } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { href: "/admin", label: "Dashboard", icon: LayoutGrid },
  { href: "/admin/enquiries", label: "Enquiries", icon: Inbox },
  { href: "/admin/orders", label: "Orders", icon: ShoppingBag },
  { href: "/admin/products", label: "Products", icon: Package },
  { href: "/admin/consultations", label: "Consultations", icon: MessageSquare },
];

export function AdminNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Admin" className="no-scrollbar flex gap-1 overflow-x-auto lg:flex-col">
      {links.map(({ href, label, icon: Icon }) => {
        const active = href === "/admin" ? pathname === href : pathname.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex shrink-0 items-center gap-3 rounded-xl px-3.5 py-2.5 text-[13px] transition-colors",
              active ? "bg-accent-deep text-white" : "text-subtle hover:bg-stone hover:text-ink",
            )}
          >
            <Icon className="size-4" strokeWidth={1.25} />
            {label}
          </Link>
        );
      })}
      <Link href="/" className="flex shrink-0 items-center gap-3 rounded-xl px-3.5 py-2.5 text-[13px] text-subtle hover:bg-stone hover:text-ink lg:mt-6">
        <Store className="size-4" strokeWidth={1.25} />
        View store
      </Link>
    </nav>
  );
}
