export type Params = Record<string, string | undefined>;

/** Build a URL from current search params with some keys changed/removed. */
export function withParams(pathname: string, current: Params, changes: Params) {
  const next = new URLSearchParams();
  for (const [k, v] of Object.entries({ ...current, ...changes })) {
    if (v !== undefined && v !== "") next.set(k, v);
  }
  const qs = next.toString();
  return qs ? `${pathname}?${qs}` : pathname;
}

export function pickParams(sp: Record<string, string | string[] | undefined>, keys: string[]): Params {
  const out: Params = {};
  for (const k of keys) {
    const v = sp[k];
    out[k] = Array.isArray(v) ? v[0] : v;
  }
  return out;
}
