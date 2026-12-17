import { CHAT_PAGE_SIZE } from '@/constants/chat'
import { fetchWorkerApi } from '@/lib/worker-fetch-with-auth'
import type { ChatMessage } from '@/types/message.types'

export const MESSAGES_API_PATH = '/worker-api/v1/messages'

/** Sin `after`: últimos mensajes. Con `after`: solo los más nuevos que ese id (polling). */
export function listMessages(after?: number): Promise<ChatMessage[]> {
  const params = new URLSearchParams({ limit: String(CHAT_PAGE_SIZE) })
  if (after !== undefined) params.set('after', String(after))
  return fetchWorkerApi<ChatMessage[]>(`${MESSAGES_API_PATH}?${params.toString()}`)
}

export function sendMessage(message: string): Promise<ChatMessage> {
  return fetchWorkerApi<ChatMessage>(MESSAGES_API_PATH, {
    method: 'POST',
    body: JSON.stringify({ message }),
  })
}
