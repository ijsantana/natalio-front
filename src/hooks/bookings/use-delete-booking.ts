'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { bookingsKeys } from '@/hooks/bookings/bookings.keys'
import { deleteBooking } from '@/lib/bookings-api'

export function useDeleteBooking() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: number) => deleteBooking(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: bookingsKeys.all }),
  })
}
