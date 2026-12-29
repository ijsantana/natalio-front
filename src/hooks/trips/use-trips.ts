'use client'

import { useQuery } from '@tanstack/react-query'
import { useSession } from 'next-auth/react'
import { COMMON_QUERY_OPTIONS } from '@/constants/common'
import { tripsKeys } from '@/hooks/trips/trips.keys'
import { listTrips } from '@/lib/trips-api'

export function useTrips() {
  const { status } = useSession()

  return useQuery({
    queryKey: tripsKeys.list(),
    queryFn: () => listTrips(),
    enabled: status === 'authenticated',
    ...COMMON_QUERY_OPTIONS,
  })
}
