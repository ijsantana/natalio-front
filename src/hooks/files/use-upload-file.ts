'use client'

import type { Dispatch } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { filesKeys } from '@/hooks/files/files.keys'
import { uploadFile } from '@/lib/files-api'

interface UploadVariables {
  file: File
  onProgress?: Dispatch<number>
}

export function useUploadFile() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ file, onProgress }: UploadVariables) => uploadFile(file, onProgress),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: filesKeys.gallery() }),
  })
}
