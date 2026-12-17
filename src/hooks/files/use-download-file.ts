'use client'

import { useMutation } from '@tanstack/react-query'
import { fetchFileBlob } from '@/lib/files-api'
import { safeDownloadName } from '@/lib/files/file-rules'
import type { GalleryFile } from '@/types/file.types'

/** Descarga autenticada y guarda el archivo con su nombre original. */
export function useDownloadFile() {
  return useMutation({
    mutationFn: async (file: GalleryFile) => {
      const blob = await fetchFileBlob(file.id)
      const objectUrl = URL.createObjectURL(blob)
      const anchor = document.createElement('a')
      anchor.href = objectUrl
      anchor.download = safeDownloadName(file.name)
      document.body.appendChild(anchor)
      anchor.click()
      anchor.remove()
      setTimeout(() => URL.revokeObjectURL(objectUrl), 10_000)
    },
  })
}
