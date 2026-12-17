/**
 * Construye query string omitiendo `undefined` / `null` (patrón cursor-rules/hooks).
 */
export function buildQueryString(
  params: Record<string, string | number | boolean | null | undefined>,
): string {
  const usp = new URLSearchParams()
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null) continue
    usp.set(key, String(value))
  }
  return usp.toString()
}
