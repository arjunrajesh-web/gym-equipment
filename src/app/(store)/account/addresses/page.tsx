import { db } from "@/lib/db";
import { requireUser } from "@/lib/session";
import { deleteAddress, setDefaultAddress } from "@/app/actions/account";
import { AddressForm } from "@/components/account/address-form";
import { Badge } from "@/components/ui/misc";

export const metadata = { title: "Addresses" };

export default async function AddressesPage() {
  const user = await requireUser("/account/addresses");
  const addresses = await db.address.findMany({ where: { userId: user.id }, orderBy: [{ isDefault: "desc" }, { id: "asc" }] });
  return (
    <section className="space-y-6">
      <h2 className="text-[17px] font-light">Addresses</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {addresses.map((a) => (
          <div key={a.id} className="flex flex-col justify-between gap-5 rounded-[var(--radius-card)] border border-line bg-surface p-6">
            <div className="space-y-2 text-[13.5px] leading-relaxed">
              <div className="flex items-center gap-2">
                <p className="text-[14px]">{a.label}</p>
                {a.isDefault && <Badge>Default</Badge>}
              </div>
              <p className="text-ink-soft">
                {a.fullName}
                <br />
                {a.line1}
                {a.line2 ? `, ${a.line2}` : ""}
                <br />
                {a.city}, {a.state} {a.postalCode}
                <br />
                {a.country} · {a.phone}
              </p>
            </div>
            <div className="flex gap-4 text-[12px]">
              {!a.isDefault && (
                <form action={setDefaultAddress}>
                  <input type="hidden" name="id" value={a.id} />
                  <button className="text-subtle underline underline-offset-4 hover:text-ink">Make default</button>
                </form>
              )}
              <form action={deleteAddress}>
                <input type="hidden" name="id" value={a.id} />
                <button className="text-subtle underline underline-offset-4 hover:text-danger">Remove</button>
              </form>
            </div>
          </div>
        ))}
      </div>
      <AddressForm />
    </section>
  );
}
