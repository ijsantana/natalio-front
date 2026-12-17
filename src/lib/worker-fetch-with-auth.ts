import { fetchApi } from '@/lib/api/fetchApi'
import { resolveClientFirebaseIdToken } from '@/lib/resolve-client-firebase-id-token'

/** Llamada al worker con el JWT de Firebase (mismo contrato que `fetchApi`). */
export async function fetchWorkerApi<T>(
  input: string,
  init: RequestInit = {},
  idToken?: string,
): Promise<T> {
  const token = idToken ?? (await resolveClientFirebaseIdToken())
  const headers = new Headers(init.headers)
  headers.set('Authorization', `Bearer ${token}`)
  return fetchApi<T>(input, { ...init, headers })
}
