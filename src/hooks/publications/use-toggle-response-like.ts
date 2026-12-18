'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { publicationsKeys } from '@/hooks/publications/publications.keys'
import { toggleResponseLike } from '@/lib/publications-api'
import type { PublicationsPage } from '@/types/publication.types'

type FeedData = { pages: PublicationsPage[]; pageParams: unknown[] }

export function useToggleResponseLike() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: number) => toggleResponseLike(id),
    onSuccess: (updated) => {
      queryClient.setQueryData<FeedData>(publicationsKeys.feed(), (prev) => {
        if (!prev) return prev
        return {
          ...prev,
          pages: prev.pages.map((page) => ({
            ...page,
            items: page.items.map((item) =>
              item.id === updated.publicationId
                ? {
                    ...item,
                    responses: item.responses.map((r) => (r.id === updated.id ? updated : r)),
                  }
                : item,
            ),
          })),
        }
      })
    },
  })
}
