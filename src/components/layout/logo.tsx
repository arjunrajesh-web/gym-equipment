import Image from "next/image";
import Link from "next/link";
import { site } from "@/config/site";
import { cn } from "@/lib/utils";

/** UNI sports logo (white + red, transparent background). Source: public/brand/unisports-logo.png */
export function Logo({ className, imageClassName }: { className?: string; imageClassName?: string }) {
  return (
    <Link href="/" className={cn("inline-flex items-center", className)} aria-label={`${site.name} home`}>
      <Image
        src={site.logo.src}
        alt={site.name}
        width={site.logo.width}
        height={site.logo.height}
        priority
        className={cn("h-11 w-auto", imageClassName)}
      />
    </Link>
  );
}

/** Toorx wordmark (white, transparent background). Source: public/brand/toorx-logo.png */
export function ToorxLogo({ className }: { className?: string }) {
  const { logo, name } = site.partner;
  return <Image src={logo.src} alt={name} width={logo.width} height={logo.height} className={cn("h-6 w-auto", className)} />;
}
