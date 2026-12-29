'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { tripsKeys } from '@/hooks/trips/trips.keys'
import { createTrip } from '@/lib/trips-api'
import type { CreateTripBody } from '@/types/trip.types'

export function useCreateTrip() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (body: CreateTripBody) => createTrip(body),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: tripsKeys.all }),
  })
}
