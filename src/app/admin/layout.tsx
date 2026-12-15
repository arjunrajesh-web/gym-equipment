import { requireAdmin } from "@/lib/session";
import { logout } from "@/app/actions/auth";
import { AdminNav } from "@/components/admin/admin-nav";
import { Logo } from "@/components/layout/logo";
import { site } from "@/config/site";

export const metadata = { title: { default: "Admin", template: `%s · Admin · ${site.name}` }, robots: { index: false } };

export default async function AdminLayout({ children }: LayoutProps<"/admin">) {
  const user = await requireAdmin();
  return (
    <div className="theme-light flex min-h-svh flex-col bg-canvas text-ink lg:flex-row">
      <aside className="theme-dark space-y-6 border-b border-line bg-canvas p-4 text-ink lg:sticky lg:top-0 lg:h-svh lg:w-60 lg:shrink-0 lg:border-r lg:border-b-0 lg:p-6">
        <div className="flex items-center justify-between lg:block lg:space-y-1">
          <Logo imageClassName="h-10" />
          <p className="text-[11px] text-subtle">Store admin</p>
        </div>
        <AdminNav />
        <div className="hidden space-y-1 border-t border-line pt-4 text-[12px] lg:block">
          <p className="truncate text-subtle">{user.email}</p>
          <form action={logout}>
            <button className="text-subtle underline underline-offset-4 hover:text-ink">Sign out</button>
          </form>
        </div>
      </aside>
      <main className="min-w-0 flex-1 p-5 sm:p-8 lg:p-12">{children}</main>
    </div>
  );
}
