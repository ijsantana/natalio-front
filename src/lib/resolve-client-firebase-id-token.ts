import { getSession } from 'next-auth/react'
import { firebaseAuth } from '@/config/firebase'
import { APIError } from '@/lib/api/fetchApi'
import {
  exchangeFirebaseRefreshToken,
  isFirebaseIdTokenExpired,
} from '@/lib/firebase-id-token-helpers'

/**
 * ID token válido para llamar al worker desde el cliente.
 * 1) SDK de Firebase (`getIdToken`) tras `authStateReady`.
 * 2) Sin usuario persistido: refresh con el `refreshToken` de la sesión.
 * 3) Último recurso: `accessToken` de sesión si aún no expiró.
 */
export async function resolveClientFirebaseIdToken(): Promise<string> {
  await firebaseAuth.authStateReady()

  const user = firebaseAuth.currentUser
  if (user) {
    return user.getIdToken()
  }

  const session = await getSession()

  const refreshToken = session?.user.refreshToken
  if (refreshToken) {
    const refreshed = await exchangeFirebaseRefreshToken(refreshToken)
    if (refreshed?.id_token) {
      return refreshed.id_token
    }
  }

  const accessToken = session?.user.accessToken
  if (accessToken && !isFirebaseIdTokenExpired(accessToken)) {
    return accessToken
  }

  throw new APIError('No hay sesión de Firebase', 401)
}
