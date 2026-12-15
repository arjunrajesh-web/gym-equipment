"use client";

import { useActionState } from "react";
import { saveProduct, type AdminFormState } from "@/app/actions/admin";
import { Button, ButtonLink } from "@/components/ui/button";
import { Field, FormMessage, Input, Select, Textarea } from "@/components/ui/form";

export type ProductFormValues = {
  id?: string;
  name: string;
  slug: string;
  modelCode: string;
  brand: string;
  tagline: string;
  description: string;
  price: string;
  compareAtPrice: string;
  stock: string;
  categoryId: string;
  useType: string;
  dimensions: string;
  materials: string;
  images: string;
  highlights: string;
  specs: string;
  featured: boolean;
  isNew: boolean;
  active: boolean;
  focusIds: string[];
};

export function ProductForm({
  values,
  categories,
  focuses,
}: {
  values: ProductFormValues;
  categories: { id: string; name: string }[];
  focuses: { id: string; name: string }[];
}) {
  const [state, action, pending] = useActionState<AdminFormState, FormData>(saveProduct, {});
  const fe = state.fieldErrors ?? {};

  return (
    <form action={action} className="grid gap-8 xl:grid-cols-[1.6fr_1fr]">
      {values.id && <input type="hidden" name="id" value={values.id} />}
      <div className="space-y-6 rounded-[var(--radius-card)] border border-line bg-surface p-6">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Name" htmlFor="name" error={fe.name}>
            <Input id="name" name="name" defaultValue={values.name} required />
          </Field>
          <Field label="Model code" htmlFor="modelCode" error={fe.modelCode}>
            <Input id="modelCode" name="modelCode" defaultValue={values.modelCode} required placeholder="TRX-3500" />
          </Field>
          <Field label="Brand" htmlFor="brand" error={fe.brand}>
            <Input id="brand" name="brand" defaultValue={values.brand} required placeholder="Toorx" />
          </Field>
          <Field label="URL slug" htmlFor="slug" error={fe.slug} hint="Leave empty to generate from the name.">
            <Input id="slug" name="slug" defaultValue={values.slug} />
          </Field>
          <Field label="Tagline" htmlFor="tagline" error={fe.tagline} className="sm:col-span-2">
            <Input id="tagline" name="tagline" defaultValue={values.tagline} required />
          </Field>
          <Field label="Description" htmlFor="description" error={fe.description} className="sm:col-span-2">
            <Textarea id="description" name="description" defaultValue={values.description} required className="min-h-40" />
          </Field>
          <Field label="Highlights" htmlFor="highlights" hint="One per line." className="sm:col-span-2">
            <Textarea id="highlights" name="highlights" defaultValue={values.highlights} />
          </Field>
          <Field label="Specifications" htmlFor="specs" hint="One per line, as “Label: value”." className="sm:col-span-2">
            <Textarea id="specs" name="specs" defaultValue={values.specs} className="min-h-40 font-mono text-[12.5px]" />
          </Field>
          <Field label="Dimensions" htmlFor="dimensions">
            <Input id="dimensions" name="dimensions" defaultValue={values.dimensions} />
          </Field>
          <Field label="Materials" htmlFor="materials">
            <Input id="materials" name="materials" defaultValue={values.materials} />
          </Field>
          <Field label="Image URLs" htmlFor="images" error={fe.images} hint="One https URL per line. The first is the main image." className="sm:col-span-2">
            <Textarea id="images" name="images" defaultValue={values.images} className="font-mono text-[12px]" required />
          </Field>
        </div>
      </div>

      <div className="space-y-6">
        <div className="space-y-5 rounded-[var(--radius-card)] border border-line bg-surface p-6">
          <div className="grid grid-cols-2 gap-4">
            <Field label="Price (USD)" htmlFor="price" error={fe.price}>
              <Input id="price" name="price" type="number" step="0.01" min="0" defaultValue={values.price} required />
            </Field>
            <Field label="Compare-at price" htmlFor="compareAtPrice" error={fe.compareAtPrice}>
              <Input id="compareAtPrice" name="compareAtPrice" type="number" step="0.01" min="0" defaultValue={values.compareAtPrice} />
            </Field>
          </div>
          <Field label="Stock" htmlFor="stock" error={fe.stock}>
            <Input id="stock" name="stock" type="number" min="0" defaultValue={values.stock} required />
          </Field>
          <Field label="Category" htmlFor="categoryId" error={fe.categoryId}>
            <Select id="categoryId" name="categoryId" defaultValue={values.categoryId} required>
              <option value="">Choose…</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Use" htmlFor="useType">
            <Select id="useType" name="useType" defaultValue={values.useType}>
              <option value="HOME">Home</option>
              <option value="STUDIO">Studio</option>
              <option value="BOTH">Home & commercial</option>
            </Select>
          </Field>
          <fieldset className="space-y-2">
            <legend className="mb-2 text-[12px] font-medium text-ink-soft">Training focus</legend>
            {focuses.map((f) => (
              <label key={f.id} className="flex items-center gap-2.5 text-[13px]">
                <input type="checkbox" name="focusIds" value={f.id} defaultChecked={values.focusIds.includes(f.id)} className="size-4 accent-ink" />
                {f.name}
              </label>
            ))}
          </fieldset>
          <fieldset className="space-y-2 border-t border-line pt-4">
            {(
              [
                ["active", "Visible in store"],
                ["featured", "Featured"],
                ["isNew", "Mark as new"],
              ] as const
            ).map(([name, label]) => (
              <label key={name} className="flex items-center gap-2.5 text-[13px]">
                <input type="checkbox" name={name} defaultChecked={values[name]} className="size-4 accent-ink" />
                {label}
              </label>
            ))}
          </fieldset>
        </div>
        <FormMessage>{state.error}</FormMessage>
        <div className="flex gap-2">
          <Button glyph disabled={pending}>
            {pending ? "Saving…" : "Save product"}
          </Button>
          <ButtonLink href="/admin/products" variant="ghost">
            Cancel
          </ButtonLink>
        </div>
      </div>
    </form>
  );
}
