"use client";

import { useActionState, useState } from "react";
import { addAddress, type AddressState } from "@/app/actions/account";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/form";

export function AddressForm() {
  const [open, setOpen] = useState(false);
  const [state, action, pending] = useActionState<AddressState, FormData>(async (prev, formData) => {
    const result = await addAddress(prev, formData);
    if (result.ok) setOpen(false);
    return result;
  }, {});
  const fe = state.fieldErrors ?? {};


  if (!open)
    return (
      <Button variant="outline" glyph onClick={() => setOpen(true)}>
        Add an address
      </Button>
    );

  return (
    <form action={action} className="grid gap-5 rounded-[var(--radius-card)] border border-line bg-surface p-6 sm:grid-cols-2">
      <Field label="Label" htmlFor="label">
        <Input id="label" name="label" defaultValue="Home" />
      </Field>
      <Field label="Full name" htmlFor="fullName" error={fe.fullName}>
        <Input id="fullName" name="fullName" autoComplete="name" required />
      </Field>
      <Field label="Street address" htmlFor="line1" error={fe.line1} className="sm:col-span-2">
        <Input id="line1" name="line1" autoComplete="address-line1" required />
      </Field>
      <Field label="Apartment, suite (optional)" htmlFor="line2" className="sm:col-span-2">
        <Input id="line2" name="line2" autoComplete="address-line2" />
      </Field>
      <Field label="City" htmlFor="city" error={fe.city}>
        <Input id="city" name="city" autoComplete="address-level2" required />
      </Field>
      <Field label="State / region" htmlFor="state" error={fe.state}>
        <Input id="state" name="state" autoComplete="address-level1" required />
      </Field>
      <Field label="Postal code" htmlFor="postalCode" error={fe.postalCode}>
        <Input id="postalCode" name="postalCode" autoComplete="postal-code" required />
      </Field>
      <Field label="Country" htmlFor="country">
        <Input id="country" name="country" autoComplete="country-name" defaultValue="United States" required />
      </Field>
      <Field label="Phone" htmlFor="phone" error={fe.phone} className="sm:col-span-2">
        <Input id="phone" name="phone" type="tel" autoComplete="tel" required />
      </Field>
      <div className="flex gap-2 sm:col-span-2">
        <Button disabled={pending}>{pending ? "Saving…" : "Save address"}</Button>
        <Button type="button" variant="ghost" onClick={() => setOpen(false)}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
