'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { bookingsKeys } from '@/hooks/bookings/bookings.keys'
import { updateBookingStatus } from '@/lib/bookings-api'
import type { BookingStatus } from '@/types/booking.types'

interface UpdateStatusVariables {
  id: number
  status: BookingStatus
}

/** Aceptar o rechazar un plan (cualquier people/admin puede). */
export function useUpdateBookingStatus() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, status }: UpdateStatusVariables) => updateBookingStatus(id, status),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: bookingsKeys.all }),
  })
}
