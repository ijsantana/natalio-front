'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import type { Dispatch } from 'react'
import { publicationsKeys } from '@/hooks/publications/publications.keys'
import { createPublication } from '@/lib/publications-api'

export function useCreatePublication() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({
      photo,
      message,
      onProgress,
    }: {
      photo: File
      message: string
      onProgress?: Dispatch<number>
    }) => createPublication(photo, message, onProgress),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: publicationsKeys.feed() })
    },
  })
}
