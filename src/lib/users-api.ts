import { fetchWorkerApi } from '@/lib/worker-fetch-with-auth'
import type { CurrentUser, RegisterUserBody } from '@/types/user.types'

export const USERS_API_PATH = '/worker-api/v1/users'

/** Perfil del usuario autenticado (incluye rol según D1). */
export function getCurrentUser(idToken?: string): Promise<CurrentUser> {
  return fetchWorkerApi<CurrentUser>(`${USERS_API_PATH}/me`, {}, idToken)
}

/** Alta idempotente tras el login con Google. */
export function registerCurrentUser(
  body: RegisterUserBody,
  idToken?: string,
): Promise<CurrentUser> {
  return fetchWorkerApi<CurrentUser>(
    USERS_API_PATH,
    { method: 'POST', body: JSON.stringify(body) },
    idToken,
  )
}
