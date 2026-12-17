'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { bookingsKeys } from '@/hooks/bookings/bookings.keys'
import { createBooking } from '@/lib/bookings-api'
import type { CreateBookingBody } from '@/types/booking.types'

export function useCreateBooking() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (body: CreateBookingBody) => createBooking(body),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: bookingsKeys.all }),
  })
}
