import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/session";
import { AuthShell } from "@/components/auth/auth-shell";
import { LoginForm } from "@/components/auth/auth-forms";

export const metadata: Metadata = { title: "Sign in", robots: { index: false } };

export default async function LoginPage({ searchParams }: PageProps<"/login">) {
  const { callbackUrl } = await searchParams;
  const cb = typeof callbackUrl === "string" && callbackUrl.startsWith("/") && !callbackUrl.startsWith("//") ? callbackUrl : "/account";
  if (await getCurrentUser()) redirect(cb);
  return (
    <AuthShell eyebrow="Account" lead="Welcome back." rest="Sign in to your account." image="https://images.unsplash.com/photo-1747239069226-55382c570116">
      <LoginForm callbackUrl={cb} />
      <p className="rounded-xl bg-stone/70 px-4 py-3 text-[12px] text-subtle">
        Demo customer: demo@unisports.test / Demo1234! · Admin: admin@unisports.test / Admin123!
      </p>
    </AuthShell>
  );
}
