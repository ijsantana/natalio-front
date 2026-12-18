'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { publicationsKeys } from '@/hooks/publications/publications.keys'
import { createResponse } from '@/lib/publications-api'
import type { PublicationsPage } from '@/types/publication.types'

type FeedData = { pages: PublicationsPage[]; pageParams: unknown[] }

export function useCreateResponse() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ publicationId, message }: { publicationId: number; message: string }) =>
      createResponse(publicationId, message),
    onSuccess: (created) => {
      queryClient.setQueryData<FeedData>(publicationsKeys.feed(), (prev) => {
        if (!prev) return prev
        return {
          ...prev,
          pages: prev.pages.map((page) => ({
            ...page,
            items: page.items.map((item) =>
              item.id === created.publicationId
                ? { ...item, responses: [created, ...item.responses] }
                : item,
            ),
          })),
        }
      })
    },
  })
}
