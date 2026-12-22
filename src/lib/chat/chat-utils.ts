import { tz } from '@date-fns/tz'
import { format } from 'date-fns'
import { APP_TIME_ZONE } from '@/constants/time'
import type { ChatMessage } from '@/types/message.types'

/** Id del último mensaje confirmado por el worker (ignora los pendientes). */
export function lastRealId(messages: readonly ChatMessage[] | undefined): number | undefined {
  let last: number | undefined
  for (const m of messages ?? []) {
    if (!m.pending && (last === undefined || m.id > last)) last = m.id
  }
  return last
}

/**
 * Une los mensajes ya cargados con los recién traídos: sin duplicados (gana el nuevo),
 * ordenados por id y con los pendientes (optimistas) siempre al final.
 */
export function mergeMessages(
  previous: readonly ChatMessage[] | undefined,
  fresh: readonly ChatMessage[],
): ChatMessage[] {
  const byId = new Map<number, ChatMessage>()
  const pending: ChatMessage[] = []
  for (const m of previous ?? []) {
    if (m.pending) pending.push(m)
    else byId.set(m.id, m)
  }
  for (const m of fresh) byId.set(m.id, m)
  return [...[...byId.values()].sort((a, b) => a.id - b.id), ...pending]
}

/**
 * Reemplaza los mensajes confirmados por la lista visible que devolvió el worker,
 * así desaparecen los que se ocultaron en la base. Conserva los pendientes al final.
 */
export function replaceVisibleMessages(
  previous: readonly ChatMessage[] | undefined,
  visible: readonly ChatMessage[],
): ChatMessage[] {
  const pending = (previous ?? []).filter((m) => m.pending)
  return [...[...visible].sort((a, b) => a.id - b.id), ...pending]
}

/** `HH:mm` si es de hoy y `dd/MM HH:mm` si no; siempre en hora de Buenos Aires. */
export function formatMessageTime(iso: string, now: Date = new Date()): string {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return ''
  const opts = { in: tz(APP_TIME_ZONE) }
  const sameDay = format(date, 'yyyy-MM-dd', opts) === format(now, 'yyyy-MM-dd', opts)
  return format(date, sameDay ? 'HH:mm' : 'dd/MM HH:mm', opts)
}

/** Fecha y hora completas (`dd/MM/yyyy HH:mm`) en hora de Buenos Aires. */
export function formatPublicationDateTime(iso: string): string {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return ''
  return format(date, 'dd/MM/yyyy HH:mm', { in: tz(APP_TIME_ZONE) })
}

export interface ViewportMetrics {
  height: number
  offsetTop: number
}

export interface SheetLayout {
  /** Distancia desde el borde inferior del layout viewport (px). */
  bottom: number
  height: number
}

const SHEET_MAX_HEIGHT = 640

/**
 * Panel inferior que sigue al viewport visual: con el teclado abierto (iOS no reduce el layout
 * viewport) queda pegado justo encima del teclado y nunca más alto que el espacio visible.
 */
export function computeSheetLayout(viewport: ViewportMetrics, layoutHeight: number): SheetLayout {
  const bottom = Math.max(0, Math.round(layoutHeight - viewport.offsetTop - viewport.height))
  const height = Math.min(Math.round(viewport.height * 0.9), SHEET_MAX_HEIGHT)
  return { bottom, height }
}
