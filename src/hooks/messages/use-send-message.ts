'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { messagesKeys } from '@/hooks/messages/messages.keys'
import { useCurrentUser } from '@/hooks/users/use-current-user'
import { mergeMessages } from '@/lib/chat/chat-utils'
import { sendMessage } from '@/lib/messages-api'
import type { ChatMessage } from '@/types/message.types'

let tempSeq = 0

/**
 * Envío con actualización optimista: el mensaje aparece al instante (pendiente, id negativo)
 * y se reemplaza por el real al confirmar; si falla se quita (la UI restaura el borrador).
 */
export function useSendMessage() {
  const queryClient = useQueryClient()
  const { user } = useCurrentUser()

  const removePending = (tempId: number | undefined) => {
    queryClient.setQueryData<ChatMessage[]>(messagesKeys.chat(), (old) =>
      old?.filter((m) => m.id !== tempId),
    )
  }

  return useMutation({
    mutationFn: (message: string) => sendMessage(message),
    onMutate: async (message) => {
      // Evita que un poll en vuelo pise el mensaje optimista con datos viejos.
      await queryClient.cancelQueries({ queryKey: messagesKeys.chat() })
      const tempId = -++tempSeq
      const optimistic: ChatMessage = {
        id: tempId,
        message,
        userName: user?.displayName?.trim() || user?.email || '',
        userId: user?.id ?? null,
        date: new Date().toISOString(),
        pending: true,
      }
      queryClient.setQueryData<ChatMessage[]>(messagesKeys.chat(), (old) => [
        ...(old ?? []),
        optimistic,
      ])
      return { tempId }
    },
    onSuccess: (created, _message, context) => {
      removePending(context.tempId)
      queryClient.setQueryData<ChatMessage[]>(messagesKeys.chat(), (old) =>
        mergeMessages(old, [created]),
      )
    },
    onError: (_error, _message, context) => removePending(context?.tempId),
  })
}
