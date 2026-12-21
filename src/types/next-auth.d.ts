import type { DefaultSession } from 'next-auth'

declare module 'next-auth' {
  interface User {
    accessToken?: string
    refreshToken?: string
  }

  interface Session {
    user: {
      accessToken?: string
      refreshToken?: string
      roleId?: number
      roleName?: string | null
    } & DefaultSession['user']
  }
}

declare module '@auth/core/jwt' {
  interface JWT {
    id?: string
    accessToken?: string
    refreshToken?: string
    roleId?: number
    roleName?: string | null
    lastActivity?: number
  }
}
