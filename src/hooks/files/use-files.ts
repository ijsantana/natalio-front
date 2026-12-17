'use client'

import { useQuery } from '@tanstack/react-query'
import { useSession } from 'next-auth/react'
import { COMMON_QUERY_OPTIONS } from '@/constants/common'
import { filesKeys } from '@/hooks/files/files.keys'
import { listFiles } from '@/lib/files-api'

/** Galería de fotos y videos (más nuevos primero). */
export function useFiles() {
  const { status } = useSession()

  return useQuery({
    queryKey: filesKeys.gallery(),
    queryFn: () => listFiles(),
    enabled: status === 'authenticated',
    ...COMMON_QUERY_OPTIONS,
  })
}
