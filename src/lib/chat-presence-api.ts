import { fetchWorkerApi } from '@/lib/worker-fetch-with-auth'
import type { ChatPresence } from '@/types/chat-presence.types'

export const CHAT_PRESENCE_API_PATH = '/worker-api/v1/chat-presence'

/** Avisa que el usuario tiene el chat abierto. Responde 204. */
export function heartbeatChatPresence(): Promise<void> {
  return fetchWorkerApi<void>(CHAT_PRESENCE_API_PATH, { method: 'POST' })
}

/** Avisa que el usuario dejó el chat. Responde 204. */
export function leaveChatPresence(): Promise<void> {
  return fetchWorkerApi<void>(CHAT_PRESENCE_API_PATH, { method: 'DELETE' })
}

/** Indica si otra persona tiene el chat abierto. */
export function getChatPresence(): Promise<ChatPresence> {
  return fetchWorkerApi<ChatPresence>(CHAT_PRESENCE_API_PATH)
}
