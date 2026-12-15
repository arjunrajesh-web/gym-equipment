import { db } from "@/lib/db";
import { formatDate } from "@/lib/format";
import { updateConsultation } from "@/app/actions/admin";
import { AdminHeader } from "@/components/admin/ui";
import { Badge } from "@/components/ui/misc";

export const metadata = { title: "Consultations" };

const labels: Record<string, string> = { NEW: "New", CONTACTED: "Contacted", CLOSED: "Closed" };
const spaces: Record<string, string> = { HOME: "Private home", STUDIO: "Commercial gym / studio", HOTEL: "Hotel / residence", OTHER: "Other" };

export default async function ConsultationsPage() {
  const requests = await db.consultationRequest.findMany({ orderBy: [{ status: "desc" }, { createdAt: "desc" }] });
  return (
    <>
      <AdminHeader title="Consultations" sub={`${requests.filter((r) => r.status === "NEW").length} new`} />
      <div className="space-y-4">
        {requests.length === 0 && <p className="text-subtle">No requests yet.</p>}
        {requests.map((r) => (
          <article key={r.id} className="grid gap-6 rounded-[var(--radius-card)] border border-line bg-surface p-6 lg:grid-cols-[1fr_2fr_auto]">
            <div className="space-y-1 text-[13px]">
              <div className="flex items-center gap-2">
                <p className="text-[15px]">{r.name}</p>
                <Badge tone={r.status === "NEW" ? "dark" : "default"}>{labels[r.status]}</Badge>
              </div>
              <a href={`mailto:${r.email}`} className="block text-subtle underline-offset-4 hover:underline">
                {r.email}
              </a>
              {r.phone && <p className="text-subtle">{r.phone}</p>}
              <p className="text-[12px] text-subtle">{formatDate(r.createdAt, true)}</p>
            </div>
            <div className="space-y-3 text-[13px]">
              <p className="text-subtle">
                {[spaces[r.spaceType], r.roomSize, r.focus, r.budget].filter(Boolean).join(" · ")}
              </p>
              <p className="leading-relaxed">{r.message}</p>
            </div>
            <form key={r.status} action={updateConsultation} className="flex items-start gap-2">
              <input type="hidden" name="id" value={r.id} />
              <select name="status" defaultValue={r.status} aria-label="Status" className="h-9 rounded-full border border-line bg-canvas px-3 text-[12px]">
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
