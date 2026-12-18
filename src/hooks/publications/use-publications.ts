'use client'

import { useInfiniteQuery } from '@tanstack/react-query'
import { useSession } from 'next-auth/react'
import { COMMON_QUERY_OPTIONS } from '@/constants/common'
import { publicationsKeys } from '@/hooks/publications/publications.keys'
import { listPublications } from '@/lib/publications-api'

const PAGE_SIZE = 20

/** Feed de publicaciones (páginas de 20, más recientes primero). */
export function usePublications() {
  const { status } = useSession()

  return useInfiniteQuery({
    queryKey: publicationsKeys.feed(),
    queryFn: ({ pageParam }) => listPublications({ cursor: pageParam, limit: PAGE_SIZE }),
    initialPageParam: undefined as number | undefined,
    getNextPageParam: (last) => (last.hasMore ? (last.nextCursor ?? undefined) : undefined),
    enabled: status === 'authenticated',
    ...COMMON_QUERY_OPTIONS,
  })
}
