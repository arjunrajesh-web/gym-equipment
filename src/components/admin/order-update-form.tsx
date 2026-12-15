"use client";

import { useActionState, useState } from "react";
import { updateOrder, type AdminFormState } from "@/app/actions/admin";
import { ORDER_STATUSES, statusLabel } from "@/lib/order-status";
import { Button } from "@/components/ui/button";
import { Field, FormMessage, Input, Select, Textarea } from "@/components/ui/form";

export function OrderUpdateForm({
  order,
}: {
  order: { id: string; status: string; trackingCarrier: string | null; trackingNumber: string | null };
}) {
  // Controlled fields: React resets uncontrolled inputs after an action, which
  // would show the old status and risk saving it back by accident.
  const [status, setStatus] = useState(order.status);
  const [carrier, setCarrier] = useState(order.trackingCarrier ?? "");
  const [tracking, setTracking] = useState(order.trackingNumber ?? "");
  const [note, setNote] = useState("");
  const [state, action, pending] = useActionState<AdminFormState, FormData>(async (prev, formData) => {
    const result = await updateOrder(prev, formData);
    if (result.ok) setNote("");
    return result;
  }, {});
  return (
    <form action={action} className="space-y-5 rounded-[var(--radius-card)] border border-line bg-surface p-6">
      <input type="hidden" name="orderId" value={order.id} />
      <p className="text-[15px]">Update fulfilment</p>
      <Field label="Status" htmlFor="status">
        <Select id="status" name="status" value={status} onChange={(e) => setStatus(e.target.value)}>
          {ORDER_STATUSES.map((s) => (
            <option key={s} value={s}>
              {statusLabel[s]}
            </option>
          ))}
        </Select>
      </Field>
      <Field label="Carrier" htmlFor="trackingCarrier">
        <Input id="trackingCarrier" name="trackingCarrier" value={carrier} onChange={(e) => setCarrier(e.target.value)} placeholder="UNI sports Delivery, DHL…" />
      </Field>
      <Field label="Tracking number" htmlFor="trackingNumber">
        <Input id="trackingNumber" name="trackingNumber" value={tracking} onChange={(e) => setTracking(e.target.value)} />
      </Field>
      <Field label="Customer-visible note (optional)" htmlFor="note" hint="Shown on the customer’s tracking timeline.">
        <Textarea id="note" name="note" className="min-h-20" value={note} onChange={(e) => setNote(e.target.value)} />
      </Field>
      <FormMessage>{state.error}</FormMessage>
      <FormMessage tone="success">{state.ok ? "Order updated." : undefined}</FormMessage>
      <Button glyph disabled={pending} className="w-full">
        {pending ? "Saving…" : "Save update"}
      </Button>
    </form>
  );
}
