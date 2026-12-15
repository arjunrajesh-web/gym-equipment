"use client";

import { useActionState } from "react";
import { requestConsultation, type ConsultationState } from "@/app/actions/consultation";
import { Button, ButtonLink } from "@/components/ui/button";
import { Field, FormMessage, Input, Select, Textarea } from "@/components/ui/form";

export function ConsultationForm({ focuses }: { focuses: string[] }) {
  const [state, action, pending] = useActionState<ConsultationState, FormData>(requestConsultation, {});
  const v = state.values ?? {};
  const fe = state.fieldErrors ?? {};

  if (state.ok)
    return (
      <div className="space-y-5 rounded-[var(--radius-card)] border border-line bg-surface p-8" role="status">
        <p className="text-title font-light tracking-tightish">Thank you — we’ve received your request.</p>
        <p className="text-subtle">A UNI sports specialist will reply within one working day with next steps and a time to talk.</p>
        <ButtonLink href="/shop" variant="outline" glyph>
          Explore equipment meanwhile
        </ButtonLink>
      </div>
    );

  return (
    <form action={action} className="grid gap-5 sm:grid-cols-2">
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <Field label="Name" htmlFor="name" error={fe.name}>
        <Input id="name" name="name" autoComplete="name" required defaultValue={v.name} aria-invalid={!!fe.name} />
      </Field>
      <Field label="Email" htmlFor="email" error={fe.email}>
        <Input id="email" name="email" type="email" autoComplete="email" required defaultValue={v.email} aria-invalid={!!fe.email} />
      </Field>
      <Field label="Phone (optional)" htmlFor="phone">
        <Input id="phone" name="phone" type="tel" autoComplete="tel" defaultValue={v.phone} />
      </Field>
      <Field label="Type of space" htmlFor="spaceType">
        <Select id="spaceType" name="spaceType" defaultValue={v.spaceType ?? "HOME"}>
          <option value="HOME">Private home</option>
          <option value="STUDIO">Commercial gym or studio</option>
          <option value="HOTEL">Hotel or residence</option>
          <option value="OTHER">Something else</option>
        </Select>
      </Field>
      <Field label="Approximate room size" htmlFor="roomSize">
        <Input id="roomSize" name="roomSize" placeholder="e.g. 4 × 5 m" defaultValue={v.roomSize} />
      </Field>
      <Field label="Training focus" htmlFor="focus">
        <Select id="focus" name="focus" defaultValue={v.focus ?? ""}>
          <option value="">Not sure yet</option>
          {focuses.map((f) => (
            <option key={f}>{f}</option>
          ))}
        </Select>
      </Field>
      <Field label="Budget" htmlFor="budget" className="sm:col-span-2">
        <Select id="budget" name="budget" defaultValue={v.budget ?? ""}>
          <option value="">Prefer not to say</option>
          <option>Under $1,000</option>
          <option>$1,000 – $3,000</option>
          <option>$3,000 – $10,000</option>
          <option>$10,000+</option>
        </Select>
      </Field>
      <Field label="Tell us about your space" htmlFor="message" error={fe.message} className="sm:col-span-2">
        <Textarea
          id="message"
          name="message"
          required
          defaultValue={v.message}
          aria-invalid={!!fe.message}
          placeholder="Ceiling height, flooring, light, who will train there and what you’d like to achieve…"
        />
      </Field>
      <div className="sm:col-span-2 space-y-4">
        <FormMessage>{state.error}</FormMessage>
        <Button size="lg" glyph disabled={pending}>
          {pending ? "Sending…" : "Request consultation"}
        </Button>
      </div>
    </form>
  );
}
