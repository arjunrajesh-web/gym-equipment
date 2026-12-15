"use client";

import { useActionState } from "react";
import { submitEnquiry, type EnquiryState } from "@/app/actions/enquiry";
import { site } from "@/config/site";
import { Button } from "@/components/ui/button";
import { Field, FormMessage, Input, Textarea } from "@/components/ui/form";

/** Replaces price + add-to-cart when site.enquiryMode is on. */
export function EnquiryForm({
  product,
  user,
}: {
  product: { id: string; name: string; modelCode: string; brand: string };
  user?: { name: string; email: string } | null;
}) {
  const [state, action, pending] = useActionState<EnquiryState, FormData>(submitEnquiry, {});
  const v = state.values ?? {};
  const fe = state.fieldErrors ?? {};

  if (state.ok)
    return (
      <div id="enquire" className="scroll-mt-24 space-y-3 rounded-[var(--radius-card)] border border-accent/40 bg-accent/5 p-6" role="status">
        <p className="text-[18px] font-light tracking-tightish">Thank you, your enquiry is in.</p>
        <p className="text-[13px] leading-relaxed text-subtle">
          A {site.name} specialist will contact you within one working day with the price, availability and delivery
          options for the {product.brand} {product.modelCode}.
        </p>
      </div>
    );

  return (
    <form id="enquire" action={action} className="scroll-mt-24 space-y-4 rounded-[var(--radius-card)] border border-line bg-surface p-5 sm:p-6">
      <div className="space-y-1">
        <p className="text-[15px]">Enquire about this product</p>
        <p className="text-[12.5px] text-subtle">Get the price, availability and delivery options. We usually reply within one working day.</p>
      </div>
      <input type="hidden" name="productId" value={product.id} />
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Name" htmlFor="enq-name" error={fe.name}>
          <Input id="enq-name" name="name" autoComplete="name" required defaultValue={v.name ?? user?.name} aria-invalid={!!fe.name} />
        </Field>
        <Field label="Phone" htmlFor="enq-phone" error={fe.phone}>
          <Input id="enq-phone" name="phone" type="tel" autoComplete="tel" required defaultValue={v.phone} aria-invalid={!!fe.phone} />
        </Field>
        <Field label="Email" htmlFor="enq-email" error={fe.email}>
          <Input id="enq-email" name="email" type="email" autoComplete="email" required defaultValue={v.email ?? user?.email} aria-invalid={!!fe.email} />
        </Field>
        <div className="grid grid-cols-[1fr_6rem] gap-3">
          <Field label="City (optional)" htmlFor="enq-city" error={fe.city}>
            <Input id="enq-city" name="city" autoComplete="address-level2" defaultValue={v.city} />
          </Field>
          <Field label="Quantity" htmlFor="enq-qty" error={fe.quantity}>
            <Input id="enq-qty" name="quantity" type="number" min={1} max={100} required defaultValue={v.quantity ?? "1"} aria-invalid={!!fe.quantity} />
          </Field>
        </div>
        <Field label="Message (optional)" htmlFor="enq-message" error={fe.message} className="sm:col-span-2">
          <Textarea
            id="enq-message"
            name="message"
            defaultValue={v.message}
            className="min-h-24"
            placeholder="Home or commercial use, delivery location, installation needs…"
          />
        </Field>
      </div>
      <FormMessage>{state.error}</FormMessage>
      <Button size="lg" glyph disabled={pending} className="w-full">
        {pending ? "Sending…" : "Submit enquiry"}
      </Button>
    </form>
  );
}
