import NextAuth from 'next-auth'
import Credentials from 'next-auth/providers/credentials'
import {
  decodeJwtPayload,
  exchangeFirebaseRefreshToken,
  isFirebaseIdTokenExpired,
} from '@/lib/firebase-id-token-helpers'
import { isSessionIdle, SESSION_IDLE_TIMEOUT_SECONDS } from '@/lib/session-idle'
import type { CurrentUser } from '@/types/user.types'

interface FirebaseLookupUser {
  localId: string
  email?: string
  displayName?: string
  photoUrl?: string
}

/**
 * Origen absoluto del front: el servidor necesita llamar al proxy `/worker-api/*`
 * para leer el rol del usuario al armar el JWT de sesión.
 */
function appOrigin(): string | null {
  const candidates = [
    process.env.NEXTAUTH_URL,
    process.env.AUTH_URL,
    process.env.NEXT_PUBLIC_APP_URL,
  ]
  for (const raw of candidates) {
    const trimmed = raw?.trim()
    if (trimmed) {
      return trimmed.replace(/\/$/, '')
    }
  }
  return process.env.NODE_ENV === 'development' ? 'http://localhost:3000' : null
}

/** Rol del usuario según D1 (la allowlist de emails la aplica el worker con 403). */
async function fetchRoleFromWorker(
  idToken: string,
): Promise<{ roleId: number; roleName: string } | null> {
  const origin = appOrigin()
  if (!origin) {
    return null
  }

  const res = await fetch(`${origin}/worker-api/v1/users/me`, {
    headers: { Authorization: `Bearer ${idToken}` },
  })
  if (!res.ok) {
    return null
  }

  const data = (await res.json()) as CurrentUser
  return { roleId: data.role.id, roleName: data.role.name }
}

/** Valida el ID token con Firebase (accounts:lookup) y exige proveedor Google. */
async function verifyFirebaseIdToken(idToken: string) {
  const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY
  if (!apiKey) {
    return null
  }

  const res = await fetch(
    `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${apiKey}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ idToken }),
    },
  )
  if (!res.ok) {
    return null
  }

  const data = (await res.json()) as { users?: FirebaseLookupUser[] }
  const user = data.users?.[0]
  if (!user?.localId || !user.email) {
    return null
  }

  const claims = decodeJwtPayload<{ firebase?: { sign_in_provider?: string } }>(idToken)
  if (claims?.firebase?.sign_in_provider !== 'google.com') {
    return null
  }

  return {
    id: user.localId,
    email: user.email,
    name: user.displayName ?? user.email.split('@')[0] ?? 'Usuario',
    image: user.photoUrl,
  }
}

export const { handlers, signIn, signOut, auth } = NextAuth({
  trustHost: true,
  secret: process.env.AUTH_SECRET,
  pages: { signIn: '/login' },
  session: {
    strategy: 'jwt',
    // La cookie vence 2 horas después de la última renovación.
    maxAge: SESSION_IDLE_TIMEOUT_SECONDS,
  },
  providers: [
    Credentials({
      credentials: {
        firebaseIdToken: { label: 'Firebase ID Token', type: 'text' },
        refreshToken: { label: 'Refresh Token', type: 'text' },
      },
      authorize: async (credentials) => {
        const firebaseIdToken = credentials.firebaseIdToken as string | undefined
        if (!firebaseIdToken) {
          return null
        }

        const verified = await verifyFirebaseIdToken(firebaseIdToken)
        if (!verified) {
          return null
        }

        return {
          id: verified.id,
          email: verified.email,
          name: verified.name,
          image: verified.image,
          accessToken: firebaseIdToken,
          refreshToken: (credentials.refreshToken as string | undefined) ?? undefined,
        }
      },
    }),
  ],
  callbacks: {
    jwt: async ({ token, user }) => {
      const now = Date.now()
      if (
        !user &&
        typeof token.lastActivity === 'number' &&
        isSessionIdle(token.lastActivity, now)
      ) {
        // 2 horas sin uso: invalida la sesión y NextAuth borra la cookie.
        return null
      }
      token.lastActivity = now

      if (user) {
        token.id = user.id
        token.accessToken = user.accessToken
        token.refreshToken = user.refreshToken
        if (user.image != null) {
          token.picture = user.image
        }
        if (user.name != null) {
          token.name = user.name
        }
      }

      let accessToken = token.accessToken
      if (accessToken && token.refreshToken && isFirebaseIdTokenExpired(accessToken)) {
        const refreshed = await exchangeFirebaseRefreshToken(token.refreshToken)
        if (refreshed) {
          accessToken = refreshed.id_token
          token.accessToken = refreshed.id_token
          if (refreshed.refresh_token) {
            token.refreshToken = refreshed.refresh_token
          }
        }
      }

      if (accessToken) {
        const role = await fetchRoleFromWorker(accessToken)
        if (role) {
          token.roleId = role.roleId
          token.roleName = role.roleName
        }
      }

      return token
    },
    session: ({ session, token }) => {
      Object.assign(session.user, {
        accessToken: token.accessToken,
        refreshToken: token.refreshToken,
        roleId: token.roleId,
        roleName: token.roleName ?? null,
      })
      return session
    },
  },
})
