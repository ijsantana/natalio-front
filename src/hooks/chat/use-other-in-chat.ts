'use client'

import { useQuery } from '@tanstack/react-query'
import { useSession } from 'next-auth/react'
import { CHAT_PRESENCE_POLL_INTERVAL_MS } from '@/constants/chat'
import { COMMON_QUERY_OPTIONS } from '@/constants/common'
import { chatPresenceKeys } from '@/hooks/chat/chat-presence.keys'
import { getChatPresence } from '@/lib/chat-presence-api'

/** Consulta en /espacio si otra persona tiene el chat abierto. */
export function useOtherInChat() {
  const { status } = useSession()

  return useQuery({
    queryKey: chatPresenceKeys.other(),
    queryFn: () => getChatPresence(),
    enabled: status === 'authenticated',
    ...COMMON_QUERY_OPTIONS,
    staleTime: 0,
    refetchInterval: CHAT_PRESENCE_POLL_INTERVAL_MS,
    refetchIntervalInBackground: false,
    refetchOnWindowFocus: true,
  })
}
