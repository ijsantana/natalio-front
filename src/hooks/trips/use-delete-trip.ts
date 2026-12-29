'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { tripsKeys } from '@/hooks/trips/trips.keys'
import { deleteTrip } from '@/lib/trips-api'

export function useDeleteTrip() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: number) => deleteTrip(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: tripsKeys.all }),
  })
}
