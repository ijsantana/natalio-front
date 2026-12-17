'use client'

import { useQuery } from '@tanstack/react-query'
import { useSession } from 'next-auth/react'
import { COMMON_QUERY_OPTIONS } from '@/constants/common'
import { bookingsKeys } from '@/hooks/bookings/bookings.keys'
import { monthRange } from '@/lib/bookings/booking-utils'
import { listBookings } from '@/lib/bookings-api'

/** Planes del mes visible en el calendario (rango en hora de Buenos Aires). */
export function useBookings(month: Date) {
  const { status } = useSession()
  const { from, to } = monthRange(month)

  return useQuery({
    queryKey: bookingsKeys.range(from, to),
    queryFn: () => listBookings({ from, to }),
    enabled: status === 'authenticated',
    ...COMMON_QUERY_OPTIONS,
  })
}
