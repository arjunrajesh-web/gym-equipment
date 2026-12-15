import Link from "next/link";
import { db } from "@/lib/db";
import { formatDate } from "@/lib/format";
import { updateEnquiry } from "@/app/actions/admin";
import { AdminHeader } from "@/components/admin/ui";
import { Badge } from "@/components/ui/misc";

export const metadata = { title: "Enquiries" };

const labels: Record<string, string> = { NEW: "New", CONTACTED: "Contacted", QUOTED: "Quoted", CLOSED: "Closed" };

export default async function EnquiriesPage() {
  const enquiries = await db.enquiry.findMany({
    orderBy: { createdAt: "desc" },
    include: { product: { select: { slug: true, brand: true, price: true } } },
    take: 200,
  });
  // New first, then by date.
  enquiries.sort((a, b) => Number(b.status === "NEW") - Number(a.status === "NEW"));
  const fresh = enquiries.filter((e) => e.status === "NEW").length;

  return (
    <>
      <AdminHeader title="Enquiries" sub={`${fresh} new · product enquiries from the storefront`} />
      <div className="space-y-4">
        {enquiries.length === 0 && <p className="text-subtle">No enquiries yet. They appear here when a customer submits the form on a product page.</p>}
        {enquiries.map((e) => (
          <article key={e.id} className="grid gap-6 rounded-[var(--radius-card)] border border-line bg-surface p-6 lg:grid-cols-[1fr_2fr_auto]">
            <div className="space-y-1 text-[13px]">
              <div className="flex items-center gap-2">
                <p className="text-[15px]">{e.name}</p>
                <Badge tone={e.status === "NEW" ? "dark" : "default"}>{labels[e.status] ?? e.status}</Badge>
              </div>
              <a href={`tel:${e.phone.replace(/[^+\d]/g, "")}`} className="block text-ink-soft underline-offset-4 hover:underline">
                {e.phone}
              </a>
              <a href={`mailto:${e.email}`} className="block text-subtle underline-offset-4 hover:underline">
                {e.email}
              </a>
              {e.city && <p className="text-subtle">{e.city}</p>}
              <p className="text-[12px] text-subtle">{formatDate(e.createdAt, true)}</p>
            </div>
            <div className="space-y-3 text-[13px]">
              <p>
                {e.product ? (
                  <Link href={`/product/${e.product.slug}`} className="underline-offset-4 hover:underline" target="_blank">
                    {e.product.brand} {e.modelCode} · {e.productName}
                  </Link>
                ) : (
                  <span>
                    {e.modelCode} · {e.productName} <span className="text-subtle">(product removed)</span>
                  </span>
                )}
                <span className="text-subtle"> · Qty {e.quantity}</span>
              </p>
              {e.message ? <p className="leading-relaxed text-ink-soft">{e.message}</p> : <p className="text-subtle">No message.</p>}
            </div>
            <form key={e.status} action={updateEnquiry} className="flex items-start gap-2">
              <input type="hidden" name="id" value={e.id} />
              <select name="status" defaultValue={e.status} aria-label="Status" className="h-9 rounded-full border border-line bg-canvas px-3 text-[12px]">
                {Object.entries(labels).map(([v, l]) => (
                  <option key={v} value={v}>
                    {l}
                  </option>
                ))}
              </select>
              <button className="h-9 rounded-full bg-accent-deep px-4 text-[12px] text-white hover:bg-accent-dark">Save</button>
            </form>
          </article>
        ))}
      </div>
    </>
  );
}
