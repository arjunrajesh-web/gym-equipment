import "server-only";
import { notFound } from "next/navigation";
import { site } from "@/config/site";

/**
 * Guard for cart / checkout / payment code paths. In enquiry mode the store
 * doesn't sell online, so these must not run (and must not leak prices) even
 * if someone calls a server action directly.
 */
export function assertOnlineSelling() {
  if (site.enquiryMode) throw new Error("Online ordering is disabled. Please submit an enquiry.");
}

/** Page-level guard: 404 for cart/checkout pages while in enquiry mode. */
export function requireOnlineSelling() {
  if (site.enquiryMode) notFound();
}
