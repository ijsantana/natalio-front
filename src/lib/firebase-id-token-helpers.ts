/**
 * Utilidades para ID tokens de Firebase (sin validar firma: solo `exp` para decidir refresh).
 */

export function decodeJwtPayload<T extends Record<string, unknown>>(jwt: string): T | null {
  try {
    const parts = jwt.split('.')
    const segment = parts[1]
    if (!segment) return null
    const base64 = segment.replace(/-/g, '+').replace(/_/g, '/')
    const padded = base64 + '==='.slice((base64.length + 3) % 4)
    const json =
      typeof Buffer !== 'undefined' ? Buffer.from(padded, 'base64').toString('utf8') : atob(padded)
    return JSON.parse(json) as T
  } catch {
    return null
  }
}

/** true si falta exp o ya caducó (margen para clock skew y latencia). */
export function isFirebaseIdTokenExpired(idToken: string, skewSeconds = 120): boolean {
  const payload = decodeJwtPayload<{ exp?: number }>(idToken)
  if (!payload?.exp || typeof payload.exp !== 'number') return true
  const now = Math.floor(Date.now() / 1000)
  return payload.exp <= now + skewSeconds
}

export type RefreshedFirebaseTokens = {
  id_token: string
  refresh_token?: string
}

/**
 * Intercambia el refresh token de Firebase por un id_token nuevo (REST, mismo flujo que el SDK).
 */
export async function exchangeFirebaseRefreshToken(
  refreshToken: string,
): Promise<RefreshedFirebaseTokens | null> {
  const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY
  if (!apiKey) return null

  const res = await fetch(
    `https://securetoken.googleapis.com/v1/token?key=${encodeURIComponent(apiKey)}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        grant_type: 'refresh_token',
        refresh_token: refreshToken,
      }),
    },
  )

  if (!res.ok) return null

  const data = (await res.json()) as {
    id_token?: string
    refresh_token?: string
  }
  if (!data.id_token) return null
  return { id_token: data.id_token, refresh_token: data.refresh_token }
}
