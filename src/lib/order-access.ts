import "server-only";
import { cookies } from "next/headers";
import { getCurrentUser } from "@/lib/session";

const ORDER_ACCESS_COOKIE = "unisports_orders";

/** Remember which guest orders this browser may view (httpOnly cookie). */
export async function grantOrderAccess(number: string) {
  const jar = await cookies();
  const existing = (jar.get(ORDER_ACCESS_COOKIE)?.value ?? "").split(",").filter(Boolean);
  const next = [number, ...existing.filter((n) => n !== number)].slice(0, 10);
  jar.set(ORDER_ACCESS_COOKIE, next.join(","), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
}

/** Who may view an order: its account owner, an admin, or the browser that placed it. */
export async function canAccessOrder(order: { number: string; userId: string | null }) {
  const user = await getCurrentUser();
  if (user && (user.role === "ADMIN" || user.id === order.userId)) return true;
  const granted = ((await cookies()).get(ORDER_ACCESS_COOKIE)?.value ?? "").split(",");
  return granted.includes(order.number);
}
