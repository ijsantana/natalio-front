/** Mensaje del chat (`GET/POST /messages` del nat-worker). */
export interface ChatMessage {
  id: number
  message: string
  userName: string
  userId: number | null
  /** ISO 8601 (UTC). */
  date: string
  /** Solo en cliente: enviado pero aún sin confirmar por el worker (id negativo temporal). */
  pending?: boolean
}
