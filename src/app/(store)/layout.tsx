import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { CartDrawer } from "@/components/layout/cart-drawer";
import { CartSync } from "@/components/layout/cart-sync";
import { getCurrentUser } from "@/lib/session";
import { site } from "@/config/site";

export default async function StoreLayout({ children }: LayoutProps<"/">) {
  const user = await getCurrentUser();
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-accent-deep focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <Header user={user ? { name: user.name, role: user.role } : null} />
      <main id="main" className="theme-light flex flex-1 flex-col bg-canvas text-ink">
        {children}
      </main>
      <Footer />
      {!site.enquiryMode && (
        <>
          <CartDrawer />
          <CartSync userId={user?.id ?? null} />
        </>
      )}
    </>
  );
}
