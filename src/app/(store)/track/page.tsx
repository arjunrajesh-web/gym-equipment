import type { Metadata } from "next";
import { headers } from "next/headers";
import { db } from "@/lib/db";
import { rateLimit } from "@/lib/rate-limit";
import { OrderDetail } from "@/components/orders/order-detail";
import { Button } from "@/components/ui/button";
import { Field, FormMessage, Input } from "@/components/ui/form";
import { Eyebrow, TwoTone } from "@/components/ui/typography";

export const metadata: Metadata = { title: "Track your order" };

export default async function TrackPage({ searchParams }: PageProps<"/track">) {
  const sp = await searchParams;
  const number = typeof sp.order === "string" ? sp.order.trim().toUpperCase().slice(0, 30) : "";
  const email = typeof sp.email === "string" ? sp.email.trim().toLowerCase().slice(0, 120) : "";

  let order = null;
  let error: string | undefined;
  if (number && email) {
    const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
    if (!rateLimit(`track:${ip}`, 20, 60_000).ok) {
      error = "Too many lookups. Please wait a minute and try again.";
    } else {
      order = await db.order.findFirst({
        where: { number, email },
        include: { items: true, events: true },
      });
      if (!order) error = "We couldn’t find an order with those details. Check the order number and email used at checkout.";
    }
  }

  return (
    <div className="container-x py-14 sm:py-20">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <div className="space-y-8">
          <div className="space-y-4">
            <Eyebrow>Order tracking</Eyebrow>
            <TwoTone as="h1" lead="Where’s my order?" rest="Follow every step from our workshop to your room." />
          </div>
          <form method="get" className="space-y-5">
            <Field label="Order number" htmlFor="order" hint="Starts with FM- and is shown on your order confirmation.">
              <Input id="order" name="order" defaultValue={number} placeholder="FM-XXXXXXXX" required autoComplete="off" />
            </Field>
            <Field label="Email used at checkout" htmlFor="email">
              <Input id="email" name="email" type="email" defaultValue={email} required autoComplete="email" />
            </Field>
            <FormMessage>{error}</FormMessage>
            <Button glyph size="lg">
              Track order
            </Button>
          </form>
          <p className="text-[12px] text-subtle">Demo: UNI-DEMO01 · demo@unisports.test</p>
        </div>
        <div>
          {order ? (
            <OrderDetail order={order} />
          ) : (
            <div className="grid h-full min-h-72 place-items-center rounded-[var(--radius-card)] border border-dashed border-line-strong p-10 text-center text-subtle">
              Your order’s progress will appear here.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
