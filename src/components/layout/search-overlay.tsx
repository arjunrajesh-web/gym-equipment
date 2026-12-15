"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Search, X } from "lucide-react";
import { formatPrice } from "@/lib/format";
import { Sheet } from "./sheet";

type Result = { slug: string; name: string; modelCode: string; price: number | null; image: string | null; category: string };

const suggestions = ["Treadmill", "Indoor cycle", "Elliptical", "Rower", "Multi-gym", "Bench"];

export function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [results, setResults] = useState<Result[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const term = q.trim();
    if (term.length < 2) return;
    const controller = new AbortController();
    const t = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(term)}`, { signal: controller.signal });
        if (res.ok) setResults(await res.json());
      } catch {
        /* aborted */
      } finally {
        setLoading(false);
      }
    }, 180);
    return () => {
      clearTimeout(t);
      controller.abort();
    };
  }, [q]);

  const visible = q.trim().length >= 2 ? results : [];

  const close = () => {
    onClose();
    setQ("");
  };

  return (
    <Sheet open={open} onClose={close} label="Search" side="top">
      <div className="container-x py-6">
        <form
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            if (!q.trim()) return;
            router.push(`/shop?q=${encodeURIComponent(q.trim())}`);
            close();
          }}
          className="flex items-center gap-4 border-b border-ink pb-4"
        >
          <Search className="size-5 shrink-0" strokeWidth={1.25} />
          <input
            data-autofocus
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search equipment, model codes…"
            aria-label="Search products"
            className="w-full bg-transparent text-[clamp(1.4rem,3vw,2.2rem)] font-light tracking-tightish outline-none placeholder:text-mute"
          />
          <button type="button" onClick={close} className="grid size-10 shrink-0 place-items-center rounded-full hover:bg-stone" aria-label="Close search">
            <X className="size-5" strokeWidth={1.25} />
          </button>
        </form>

        <div className="py-6" aria-live="polite">
          {q.trim().length < 2 ? (
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-2 text-[12px] text-subtle">Popular</span>
              {suggestions.map((s) => (
                <button key={s} onClick={() => setQ(s)} className="h-8 rounded-full border border-line-strong px-3.5 text-[12px] hover:border-ink">
                  {s}
                </button>
              ))}
            </div>
          ) : visible.length === 0 ? (
            <p className="text-subtle">{loading ? "Searching…" : `No equipment matches “${q.trim()}”.`}</p>
          ) : (
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {visible.map((r) => (
                <li key={r.slug}>
                  <Link href={`/product/${r.slug}`} onClick={close} className="group flex items-center gap-4 rounded-2xl p-2 hover:bg-surface">
                    <div className="relative size-16 shrink-0 overflow-hidden rounded-xl bg-stone">
                      {r.image && <Image src={r.image} alt="" fill sizes="64px" className="object-cover" />}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-[13px]">
                        <span className="text-subtle">{r.modelCode} · </span>
                        {r.name}
                      </p>
                      <p className="text-[12px] text-subtle">
                        {r.category}
                        {r.price !== null && <> · {formatPrice(r.price)}</>}
                      </p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </Sheet>
  );
}
