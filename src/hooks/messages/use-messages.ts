'use client'

import { useQuery, useQueryClient } from '@tanstack/react-query'
import { useSession } from 'next-auth/react'
import { CHAT_POLL_INTERVAL_MS } from '@/constants/chat'
import { COMMON_QUERY_OPTIONS } from '@/constants/common'
import { messagesKeys } from '@/hooks/messages/messages.keys'
import { lastRealId, mergeMessages } from '@/lib/chat/chat-utils'
import { listMessages } from '@/lib/messages-api'
import type { ChatMessage } from '@/types/message.types'

/**
 * Mensajes del chat. La primera carga trae los últimos; cada poll pide solo `?after=<último id>`
 * y lo fusiona en la caché. Solo hace polling mientras `enabled` (panel abierto).
 */
export function useMessages(enabled: boolean) {
  const { status } = useSession()
  const queryClient = useQueryClient()

  return useQuery({
    queryKey: messagesKeys.chat(),
    queryFn: async () => {
      const previous = queryClient.getQueryData<ChatMessage[]>(messagesKeys.chat())
      const after = lastRealId(previous)
      const fresh = await listMessages(after)
      return mergeMessages(previous, fresh)
    },
    enabled: enabled && status === 'authenticated',
    ...COMMON_QUERY_OPTIONS,
    staleTime: 0,
    refetchInterval: CHAT_POLL_INTERVAL_MS,
    refetchIntervalInBackground: false,
  })
}
