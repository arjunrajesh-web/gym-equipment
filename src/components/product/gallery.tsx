"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function Gallery({ images, name }: { images: { url: string; alt: string }[]; name: string }) {
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);
  const current = images[index];
  const go = (dir: 1 | -1) => setIndex((i) => (i + dir + images.length) % images.length);

  if (!current) return <div className="aspect-[4/5] rounded-[var(--radius-card)] bg-stone" />;

  return (
    <div className="space-y-3">
      <div
        className="relative aspect-[4/5] cursor-zoom-in overflow-hidden rounded-[var(--radius-card)] bg-stone"
        onMouseMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          setZoom({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
        }}
        onMouseLeave={() => setZoom(null)}
      >
        <Image
          key={current.url}
          src={current.url}
          alt={current.alt}
          fill
          priority
          sizes="(min-width: 1024px) 55vw, 100vw"
          quality={85}
          className="animate-fade-in object-cover transition-transform duration-300 ease-out"
          style={zoom ? { transform: "scale(1.7)", transformOrigin: `${zoom.x}% ${zoom.y}%` } : undefined}
        />
        {images.length > 1 && (
          <div className="absolute bottom-4 right-4 flex gap-2">
            <button onClick={() => go(-1)} className="grid size-10 place-items-center rounded-full bg-canvas/90 backdrop-blur hover:bg-canvas" aria-label="Previous image">
              <ArrowLeft className="size-4" strokeWidth={1.25} />
            </button>
            <button onClick={() => go(1)} className="grid size-10 place-items-center rounded-full bg-canvas/90 backdrop-blur hover:bg-canvas" aria-label="Next image">
              <ArrowRight className="size-4" strokeWidth={1.25} />
            </button>
          </div>
        )}
        <span className="absolute left-4 top-4 rounded-full bg-canvas/90 px-2.5 py-1 text-[11px] tabular-nums backdrop-blur">
          {index + 1} / {images.length}
        </span>
      </div>
      {images.length > 1 && (
        <div className="grid grid-cols-5 gap-2.5" role="tablist" aria-label={`${name} images`}>
          {images.map((img, i) => (
            <button
              key={img.url}
              role="tab"
              aria-selected={i === index}
              aria-label={`Show image ${i + 1}`}
              onClick={() => setIndex(i)}
              className={cn(
                "relative aspect-square overflow-hidden rounded-xl bg-stone ring-offset-2 ring-offset-canvas transition",
                i === index ? "ring-1 ring-ink" : "opacity-70 hover:opacity-100",
              )}
            >
              <Image src={img.url} alt="" fill sizes="120px" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
