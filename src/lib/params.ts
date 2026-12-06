export type SearchParams = Promise<Record<string, string | string[] | undefined>>

/** Flattens search params to plain strings, dropping empty values. */
export function flat(sp: Record<string, string | string[] | undefined>, keys: string[]) {
  const out: Record<string, string> = {}
  for (const k of keys) {
    const v = sp[k]
    const s = Array.isArray(v) ? v[0] : v
    if (s) out[k] = s
  }
  return out
}

export const int = (s?: string) => (s && /^\d+$/.test(s) ? Number(s) : undefined)
