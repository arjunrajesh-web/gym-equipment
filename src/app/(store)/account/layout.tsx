import { requireUser } from "@/lib/session";
import { logout } from "@/app/actions/auth";
import { AccountNav } from "@/components/account/account-nav";

export const metadata = { robots: { index: false } };

export default async function AccountLayout({ children }: LayoutProps<"/account">) {
  const user = await requireUser("/account");
  return (
    <div className="container-x py-12 sm:py-16">
      <div className="mb-10 flex flex-col gap-2 border-b border-line pb-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[12px] text-subtle">Signed in as {user.email}</p>
          <h1 className="mt-2 text-headline font-light tracking-display">
            Hello, <span className="text-mute">{user.name.split(" ")[0]}.</span>
          </h1>
        </div>
        <form action={logout}>
          <button className="text-[13px] text-subtle underline underline-offset-4 hover:text-ink">Sign out</button>
        </form>
      </div>
      <div className="grid gap-10 lg:grid-cols-[220px_1fr] lg:gap-16">
        <AccountNav isAdmin={user.role === "ADMIN"} />
        <div className="min-w-0">{children}</div>
      </div>
    </div>
  );
}
