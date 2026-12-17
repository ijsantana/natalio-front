'use client'

import { useQuery } from '@tanstack/react-query'
import { useSession } from 'next-auth/react'
import { COMMON_QUERY_OPTIONS } from '@/constants/common'
import { usersKeys } from '@/hooks/users/users.keys'
import { isAdminRole } from '@/lib/roles'
import { getCurrentUser } from '@/lib/users-api'

/** Usuario autenticado con su rol (D1). Se ejecuta solo con sesión activa. */
export function useCurrentUser() {
  const { status } = useSession()

  const query = useQuery({
    queryKey: usersKeys.me(),
    queryFn: () => getCurrentUser(),
    enabled: status === 'authenticated',
    ...COMMON_QUERY_OPTIONS,
  })

  return {
    user: query.data,
    role: query.data?.role.name ?? null,
    isAdmin: isAdminRole(query.data?.role.name),
    isLoading: status === 'loading' || query.isLoading,
    error: query.error,
  }
}
