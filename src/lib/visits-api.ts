import { fetchApi } from '@/lib/api/fetchApi'
import { fetchWorkerApi } from '@/lib/worker-fetch-with-auth'

export const VISITS_API_PATH = '/worker-api/v1/visits'

/** Avisa al worker que se abrió /login. Es público: todavía no hay sesión. Responde 204. */
export function recordLoginPageVisit(): Promise<void> {
  return fetchApi<void>(`${VISITS_API_PATH}/login-page`, { method: 'POST' })
}

/** Avisa al worker que se abrió /espacio (queda en `login_event` con type = space). Responde 204. */
export function recordSpaceVisit(): Promise<void> {
  return fetchWorkerApi<void>(VISITS_API_PATH, { method: 'POST' })
}

/** Avisa al worker que se abrió el chat (queda en `login_event` con type = message). Responde 204. */
export function recordChatOpen(): Promise<void> {
  return fetchWorkerApi<void>(`${VISITS_API_PATH}/chat`, { method: 'POST' })
}

/** Avisa al worker que se abrió la respuesta a la carta (queda en `login_event` con type = letter). */
export function recordLetterOpen(): Promise<void> {
  return fetchWorkerApi<void>(`${VISITS_API_PATH}/letter`, { method: 'POST' })
}

/** Avisa al worker que se entró a la trivia (queda en `login_event` con type = trivia). */
export function recordTriviaVisit(): Promise<void> {
  return fetchWorkerApi<void>(`${VISITS_API_PATH}/trivia`, { method: 'POST' })
}
