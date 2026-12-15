// Custom next/image loader: uses Unsplash's own image CDN for resizing,
// passes local /public files through, and any other absolute URL unchanged.
export default function imageLoader({
  src,
  width,
  quality,
}: {
  src: string;
  width: number;
  quality?: number;
}) {
  if (src.startsWith("https://images.unsplash.com/")) {
    const url = new URL(src);
    url.searchParams.set("w", String(width));
    url.searchParams.set("q", String(quality ?? 75));
    url.searchParams.set("auto", "format");
    url.searchParams.set("fit", "crop");
    return url.toString();
  }
  if (src.startsWith("https://images.pexels.com/")) {
    const url = new URL(src);
    url.searchParams.set("w", String(width));
    url.searchParams.set("auto", "compress");
    return url.toString();
  }
  // Local files in /public (logos): served as-is; the width param keeps next/image happy.
  if (src.startsWith("/")) return `${src}?w=${width}`;
  return src;
}
