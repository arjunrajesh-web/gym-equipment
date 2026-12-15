"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import { Check, Lock } from "lucide-react";
import { quoteCart } from "@/app/actions/cart";
import { placeOrder } from "@/app/actions/checkout";
import { formatPrice } from "@/lib/format";
import { deliveryOptions, type DeliveryMethod } from "@/lib/pricing";
import { cn } from "@/lib/utils";
import { site } from "@/config/site";
import { useCart } from "@/store/cart";
import { Button, ButtonLink } from "@/components/ui/button";
import { Field, FormMessage, Input, Select, Textarea } from "@/components/ui/form";
import { EmptyState } from "@/components/ui/misc";

type Fields = {
  email: string;
  fullName: string;
  phone: string;
  line1: string;
  line2: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
};
type Quote = Awaited<ReturnType<typeof quoteCart>>;

const countries = ["United States", "Canada", "United Kingdom", "United Arab Emirates", "Australia", "Germany", "France", "India", "Singapore"];

const stepFields: (keyof Fields)[][] = [["email"], ["fullName", "phone", "line1", "city", "state", "postalCode", "country"]];

function validate(step: number, f: Fields) {
  const e: Partial<Record<keyof Fields, string>> = {};
  if (step === 0 && !/^\S+@\S+\.\S+$/.test(f.email)) e.email = "Enter a valid email address";
  if (step === 1) {
    if (f.fullName.trim().length < 2) e.fullName = "Enter your full name";
    if (f.phone.trim().length < 6) e.phone = "Enter a phone number for delivery";
    if (f.line1.trim().length < 3) e.line1 = "Enter your street address";
    if (f.city.trim().length < 2) e.city = "Enter a city";
    if (f.state.trim().length < 2) e.state = "Enter a state or region";
    if (f.postalCode.trim().length < 3) e.postalCode = "Enter a postal code";
  }
  return e;
}

function StepHeader({
index,
step,
title,
summary,
onEdit,
}: {
index: number;
step: number;
title: string;
summary?: string;
onEdit: (index: number) => void;
}) {
return (
  <div className="flex items-start justify-between gap-4">
    <div className="flex items-start gap-4">
      <span
        className={cn(
          "mt-0.5 grid size-7 shrink-0 place-items-center rounded-full border text-[12px] tabular-nums",
          step > index ? "border-accent-deep bg-accent-deep text-white" : step === index ? "border-accent" : "border-line-strong text-subtle",
        )}
      >
        {step > index ? <Check className="size-3.5" strokeWidth={2} /> : index + 1}
      </span>
      <div>
        <h2 className={cn("text-[17px] font-light tracking-tightish", step < index && "text-subtle")}>{title}</h2>
        {step > index && summary && <p className="mt-1 text-[13px] text-subtle">{summary}</p>}
      </div>
    </div>
    {step > index && (
      <button type="button" onClick={() => onEdit(index)} className="text-[12px] text-subtle underline underline-offset-4 hover:text-ink">
        Edit
      </button>
    )}
  </div>
);
}

export function CheckoutForm({
  defaults,
  signedIn,
  hasSavedAddress,
  providerLabel,
  isTestProvider,
}: {
  defaults: Fields;
  signedIn: boolean;
  hasSavedAddress: boolean;
  providerLabel: string;
  isTestProvider: boolean;
}) {
  const router = useRouter();
  const { lines, hydrated } = useCart();
  const [fields, setFields] = useState<Fields>(defaults);
  const [errors, setErrors] = useState<Partial<Record<string, string>>>({});
  const [step, setStep] = useState(defaults.email ? (defaults.line1 ? 2 : 1) : 0);
  const [method, setMethod] = useState<DeliveryMethod>("STANDARD");
  const [notes, setNotes] = useState("");
  const [saveAddress, setSaveAddress] = useState(!hasSavedAddress);
  const [quote, setQuote] = useState<Quote | null>(null);
  const [formError, setFormError] = useState<string>();
  const [pending, startTransition] = useTransition();

  const items = lines.map(({ productId, quantity }) => ({ productId, quantity }));
  const itemsKey = JSON.stringify(items);

  // Always display server-calculated prices, never the browser's copy.
  useEffect(() => {
    if (!hydrated) return;
    let cancelled = false;
    quoteCart(JSON.parse(itemsKey), method).then((q) => !cancelled && setQuote(q));
    return () => {
      cancelled = true;
    };
  }, [itemsKey, method, hydrated]);

  if (hydrated && lines.length === 0)
    return (
      <EmptyState
        title="Your cart is empty."
        action={
          <ButtonLink href="/shop" glyph>
            Explore equipment
          </ButtonLink>
        }
      />
    );

  const set = (key: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFields((f) => ({ ...f, [key]: e.target.value }));
    setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const next = (current: number) => {
    const e = validate(current, fields);
    setErrors(e);
    if (Object.keys(e).length === 0) setStep(current + 1);
  };

  const submit = () => {
    for (let s = 0; s < 2; s++) {
      const e = validate(s, fields);
      if (Object.keys(e).length) {
        setErrors(e);
        setStep(s);
        return;
      }
    }
    setFormError(undefined);
    startTransition(async () => {
      const result = await placeOrder({ ...fields, deliveryMethod: method, notes, saveAddress: signedIn && saveAddress, items });
      if (!result.ok) {
        setFormError(result.error);
        if (result.fieldErrors) {
          setErrors(result.fieldErrors);
          const first = stepFields.findIndex((fs) => fs.some((f) => result.fieldErrors![f]));
          if (first >= 0) setStep(first);
        }
        return;
      }
      if (result.external) window.location.href = result.redirectUrl;
      else router.push(result.redirectUrl);
    });
  };


  return (
    <div className="grid gap-12 lg:grid-cols-[1fr_400px] lg:gap-16">
      <div className="divide-y divide-line border-y border-line">
        {/* 1. Contact */}
        <section className="space-y-6 py-7">
          <StepHeader step={step} onEdit={setStep} index={0} title="Contact" summary={fields.email} />
          {step === 0 && (
            <div className="space-y-5 pl-11">
              <Field label="Email" htmlFor="email" error={errors.email} hint="We’ll use this to contact you about your order and to look it up for tracking.">
                <Input id="email" type="email" autoComplete="email" value={fields.email} onChange={set("email")} aria-invalid={!!errors.email} />
              </Field>
              <Button type="button" glyph onClick={() => next(0)}>
                Continue
              </Button>
            </div>
          )}
        </section>

        {/* 2. Delivery address */}
        <section className="space-y-6 py-7">
          <StepHeader
            step={step}
            onEdit={setStep}
            index={1}
            title="Delivery address"
            summary={[fields.fullName, fields.line1, fields.city, fields.postalCode, fields.country].filter(Boolean).join(", ")}
          />
          {step === 1 && (
            <div className="grid gap-5 pl-11 sm:grid-cols-2">
              <Field label="Full name" htmlFor="fullName" error={errors.fullName} className="sm:col-span-2">
                <Input id="fullName" autoComplete="name" value={fields.fullName} onChange={set("fullName")} aria-invalid={!!errors.fullName} />
              </Field>
              <Field label="Street address" htmlFor="line1" error={errors.line1} className="sm:col-span-2">
                <Input id="line1" autoComplete="address-line1" value={fields.line1} onChange={set("line1")} aria-invalid={!!errors.line1} />
              </Field>
              <Field label="Apartment, suite, floor (optional)" htmlFor="line2" className="sm:col-span-2">
                <Input id="line2" autoComplete="address-line2" value={fields.line2} onChange={set("line2")} />
              </Field>
              <Field label="City" htmlFor="city" error={errors.city}>
                <Input id="city" autoComplete="address-level2" value={fields.city} onChange={set("city")} aria-invalid={!!errors.city} />
              </Field>
              <Field label="State / region" htmlFor="state" error={errors.state}>
                <Input id="state" autoComplete="address-level1" value={fields.state} onChange={set("state")} aria-invalid={!!errors.state} />
              </Field>
              <Field label="Postal code" htmlFor="postalCode" error={errors.postalCode}>
                <Input id="postalCode" autoComplete="postal-code" value={fields.postalCode} onChange={set("postalCode")} aria-invalid={!!errors.postalCode} />
              </Field>
              <Field label="Country" htmlFor="country">
                <Select id="country" autoComplete="country-name" value={fields.country} onChange={set("country")}>
                  {countries.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </Select>
              </Field>
              <Field label="Phone" htmlFor="phone" error={errors.phone} hint="Our delivery team calls to schedule a window." className="sm:col-span-2">
                <Input id="phone" type="tel" autoComplete="tel" value={fields.phone} onChange={set("phone")} aria-invalid={!!errors.phone} />
              </Field>
              {signedIn && (
                <label className="flex items-center gap-3 text-[13px] sm:col-span-2">
                  <input type="checkbox" checked={saveAddress} onChange={(e) => setSaveAddress(e.target.checked)} className="size-4 accent-ink" />
                  Save this address to my account
                </label>
              )}
              <div className="sm:col-span-2">
                <Button type="button" glyph onClick={() => next(1)}>
                  Continue to delivery
                </Button>
              </div>
            </div>
          )}
        </section>

        {/* 3. Delivery & payment */}
        <section className="space-y-6 py-7">
          <StepHeader step={step} onEdit={setStep} index={2} title="Delivery & payment" />
          {step === 2 && (
            <div className="space-y-7 pl-11">
              <fieldset className="space-y-3">
                <legend className="mb-3 text-[12px] font-medium text-ink-soft">Delivery method</legend>
                {deliveryOptions.map((o) => {
                  const price =
                    o.id === "WHITE_GLOVE"
                      ? formatPrice(site.commerce.whiteGloveShipping)
                      : quote
                        ? quote.subtotal >= site.commerce.freeShippingThreshold
                          ? "Complimentary"
                          : formatPrice(site.commerce.standardShipping)
                        : `From ${formatPrice(site.commerce.standardShipping)}`;
                  return (
                    <label
                      key={o.id}
                      className={cn(
                        "flex cursor-pointer gap-4 rounded-2xl border p-4 transition-colors",
                        method === o.id ? "border-ink bg-surface" : "border-line hover:border-line-strong",
                      )}
                    >
                      <input type="radio" name="delivery" value={o.id} checked={method === o.id} onChange={() => setMethod(o.id)} className="mt-1 accent-ink" />
                      <div className="flex-1">
                        <div className="flex justify-between gap-4">
                          <p className="text-[14px]">{o.label}</p>
                          <p className="text-[13px] tabular-nums">{price}</p>
                        </div>
                        <p className="mt-1 text-[12.5px] text-subtle">{o.description}</p>
                      </div>
                    </label>
                  );
                })}
              </fieldset>

              <Field label="Delivery notes (optional)" htmlFor="notes" hint="Access, stairs, parking, preferred room…">
                <Textarea id="notes" value={notes} onChange={(e) => setNotes(e.target.value)} maxLength={500} className="min-h-24" />
              </Field>

              <div className="space-y-3 rounded-2xl border border-line bg-surface p-5">
                <p className="flex items-center gap-2 text-[14px]">
                  <Lock className="size-4" strokeWidth={1.25} /> Payment
                </p>
                <p className="text-[12.5px] text-subtle">
                  {isTestProvider
                    ? "Test mode: you’ll be taken to a secure test payment page. No card is charged."
                    : `You’ll complete payment on a secure page — ${providerLabel}. We never see or store your card details.`}
                </p>
              </div>

              <FormMessage>{formError}</FormMessage>

              <Button type="button" size="lg" glyph onClick={submit} disabled={pending || !quote} className="w-full sm:w-auto">
                {pending ? "Placing order…" : quote ? `Pay ${formatPrice(quote.total)}` : "Calculating…"}
              </Button>
              <p className="text-[11.5px] text-subtle">
                By placing your order you agree to our terms of sale. Prices and stock are confirmed when you pay.
              </p>
            </div>
          )}
        </section>
      </div>

      {/* Summary */}
      <aside className="h-fit space-y-5 rounded-[var(--radius-card)] border border-line bg-surface p-6 lg:sticky lg:top-24">
        <p className="text-[15px]">Order summary</p>
        <ul className="space-y-4">
          {(quote?.lines ?? lines).map((l) => (
            <li key={l.productId} className="flex gap-4">
              <div className="relative aspect-[4/5] w-14 shrink-0 overflow-hidden rounded-lg bg-stone">
                {l.image && <Image src={l.image} alt="" fill sizes="56px" className="object-cover" />}
                <span className="absolute right-1 top-1 grid min-w-4 place-items-center rounded-full bg-accent-deep px-1 text-[9.5px] leading-4 text-white">
                  {l.quantity}
                </span>
              </div>
              <div className="flex min-w-0 flex-1 justify-between gap-3 text-[13px]">
                <div className="min-w-0">
                  <p className="truncate">{l.name}</p>
                  <p className="text-[11.5px] text-subtle">{l.modelCode}</p>
                </div>
                <p className="tabular-nums">{formatPrice(l.price * l.quantity)}</p>
              </div>
            </li>
          ))}
        </ul>
        <dl className="space-y-2.5 border-t border-line pt-4 text-[13px]">
          <div className="flex justify-between">
            <dt className="text-subtle">Subtotal</dt>
            <dd className="tabular-nums">{quote ? formatPrice(quote.subtotal) : "—"}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-subtle">Delivery</dt>
            <dd className="tabular-nums">{quote ? (quote.shipping === 0 ? "Complimentary" : formatPrice(quote.shipping)) : "—"}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-subtle">Estimated tax</dt>
            <dd className="tabular-nums">{quote ? formatPrice(quote.tax) : "—"}</dd>
          </div>
          <div className="flex justify-between border-t border-line pt-3 text-[16px]">
            <dt>Total</dt>
            <dd className="tabular-nums">{quote ? formatPrice(quote.total) : "—"}</dd>
          </div>
        </dl>
      </aside>
    </div>
  );
}
