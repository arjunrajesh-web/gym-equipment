import { site } from "@/config/site";

const formatters = new Map<string, Intl.NumberFormat>();

export function formatPrice(minor: number, currency: string = site.currency) {
  const whole = minor % 100 === 0;
  const key = `${currency}-${whole}`;
  let f = formatters.get(key);
  if (!f) {
    f = new Intl.NumberFormat(site.locale, {
      style: "currency",
      currency,
      minimumFractionDigits: whole ? 0 : 2,
      maximumFractionDigits: whole ? 0 : 2,
    });
    formatters.set(key, f);
  }
  return f.format(minor / 100);
}

export function formatDate(date: Date | string, withTime = false) {
  return new Intl.DateTimeFormat(site.locale, {
    day: "numeric",
    month: "short",
    year: "numeric",
    ...(withTime ? { hour: "numeric", minute: "2-digit" } : {}),
  }).format(new Date(date));
}
