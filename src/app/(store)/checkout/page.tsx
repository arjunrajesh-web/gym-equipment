import type { Metadata } from "next";
import Link from "next/link";
import { Lock } from "lucide-react";
import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/session";
import { getPaymentProvider } from "@/lib/payments";
import { CheckoutForm } from "@/components/checkout/checkout-form";
import { requireOnlineSelling } from "@/lib/selling";

export const metadata: Metadata = { title: "Checkout", robots: { index: false } };

export default async function CheckoutPage({ searchParams }: PageProps<"/checkout">) {
  requireOnlineSelling();
  const { cancelled } = await searchParams;
  const user = await getCurrentUser();
  const address = user
    ? await db.address.findFirst({ where: { userId: user.id }, orderBy: { isDefault: "desc" } })
    : null;
  const provider = getPaymentProvider();

  return (
    <div className="container-x py-12 sm:py-16">
      <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <h1 className="text-headline font-light tracking-display">Checkout</h1>
        <p className="flex items-center gap-2 text-[12px] text-subtle">
          <Lock className="size-3.5" strokeWidth={1.5} /> Secure, encrypted checkout
        </p>
      </div>
      {cancelled && (
        <p className="mb-8 rounded-xl bg-stone px-4 py-3 text-[13px]">
          Payment was cancelled. Your cart is still here whenever you’re ready.
        </p>
      )}
      {!user && (
        <p className="mb-8 text-[13px] text-subtle">
          Have an account?{" "}
          <Link href="/login?callbackUrl=/checkout" className="text-ink underline underline-offset-4">
            Sign in
          </Link>{" "}
          for faster checkout and order history — or continue as a guest.
        </p>
      )}
      <CheckoutForm
        signedIn={!!user}
        providerLabel={provider.label}
        isTestProvider={provider.id === "mock"}
        defaults={{
          email: user?.email ?? "",
          fullName: address?.fullName ?? user?.name ?? "",
          phone: address?.phone ?? "",
          line1: address?.line1 ?? "",
          line2: address?.line2 ?? "",
          city: address?.city ?? "",
          state: address?.state ?? "",
          postalCode: address?.postalCode ?? "",
          country: address?.country ?? "United States",
        }}
        hasSavedAddress={!!address}
      />
    </div>
  );
}
