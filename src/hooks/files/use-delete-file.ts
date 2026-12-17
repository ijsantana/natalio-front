'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { filesKeys } from '@/hooks/files/files.keys'
import { deleteFile } from '@/lib/files-api'

export function useDeleteFile() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: number) => deleteFile(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: filesKeys.gallery() }),
  })
}
