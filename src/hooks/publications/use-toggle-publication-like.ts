'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { publicationsKeys } from '@/hooks/publications/publications.keys'
import { togglePublicationLike } from '@/lib/publications-api'
import type { PublicationsPage } from '@/types/publication.types'

type FeedData = { pages: PublicationsPage[]; pageParams: unknown[] }

export function useTogglePublicationLike() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: number) => togglePublicationLike(id),
    onSuccess: (updated) => {
      queryClient.setQueryData<FeedData>(publicationsKeys.feed(), (prev) => {
        if (!prev) return prev
        return {
          ...prev,
          pages: prev.pages.map((page) => ({
            ...page,
            items: page.items.map((item) =>
              item.id === updated.id
                ? {
                    ...updated,
                    responses: updated.responses.length > 0 ? updated.responses : item.responses,
                  }
                : item,
            ),
          })),
        }
      })
    },
  })
}
