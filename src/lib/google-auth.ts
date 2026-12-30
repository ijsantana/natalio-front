import { GoogleAuthProvider, signInWithPopup, signOut as firebaseSignOut } from 'firebase/auth'
import { signIn, signOut } from 'next-auth/react'
import { firebaseAuth } from '@/config/firebase'
import { APIError } from '@/lib/api/fetchApi'
import { clearReachedStage } from '@/lib/flow/flow-storage'
import { clearLastActivity, writeLastActivity } from '@/lib/session-idle'
import { registerCurrentUser } from '@/lib/users-api'

export type GoogleSessionResult = { ok: true } | { ok: false; message: string }

export const ACCESS_DENIED_MESSAGE =
  '"{\"status\":503,\"code\":\"SERVICE_UNAVAILABLE\",\"message\":\"[ERROR 503] Service Unavailable: The service is temporarily unavailable. Please try again later.\"}"'

function messageForRegisterError(error: unknown): string {
  if (error instanceof APIError && error.status === 403) {
    return ACCESS_DENIED_MESSAGE
  }
  return 'No se pudo vincular tu cuenta en el servidor. Intentá de nuevo.'
}

/**
 * Popup de Google (Firebase) → vincula el uid al usuario pre-cargado (`POST /users`) → sesión NextAuth.
 * El worker exige fila en `users` por email: si no existe responde 403 y se cierra la sesión Firebase.
 */
export async function establishSessionWithGoogle(): Promise<GoogleSessionResult> {
  const provider = new GoogleAuthProvider()
  provider.setCustomParameters({ prompt: 'select_account' })

  const { user } = await signInWithPopup(firebaseAuth, provider)
  const idToken = await user.getIdToken()

  try {
    await registerCurrentUser({ displayName: user.displayName, avatarUrl: user.photoURL }, idToken)
  } catch (error) {
    await firebaseSignOut(firebaseAuth)
    return { ok: false, message: messageForRegisterError(error) }
  }

  const result = await signIn('credentials', {
    firebaseIdToken: idToken,
    refreshToken: user.refreshToken,
    redirect: false,
  })

  if (result.error) {
    await firebaseSignOut(firebaseAuth)
    // `result.error` distingue p. ej. Configuration (falta AUTH_SECRET) de CredentialsSignin.
    return { ok: false, message: `No se pudo iniciar sesión con Google (${result.error}).` }
  }

  writeLastActivity()
  return { ok: true }
}

/** Cierra la sesión de Firebase y la de NextAuth. */
export async function endSession(): Promise<void> {
  clearReachedStage()
  clearLastActivity()
  await firebaseSignOut(firebaseAuth)
  await signOut({ redirectTo: '/login' })
}
