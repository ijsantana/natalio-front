/** Tiempo sin uso tras el cual se cierra la sesión: 2 horas. */
export const SESSION_IDLE_TIMEOUT_MS = 2 * 60 * 60 * 1000

export const SESSION_IDLE_TIMEOUT_SECONDS = SESSION_IDLE_TIMEOUT_MS / 1000

/** Última interacción del usuario, compartida entre pestañas. */
export const LAST_ACTIVITY_STORAGE_KEY = 'nat:last-activity'

/** true si desde `lastActivity` (ms) pasaron 2 horas o más. */
export function isSessionIdle(lastActivity: number, now: number = Date.now()): boolean {
  return now - lastActivity >= SESSION_IDLE_TIMEOUT_MS
}

export function readLastActivity(): number | null {
  try {
    const raw = globalThis.localStorage.getItem(LAST_ACTIVITY_STORAGE_KEY)
    if (raw === null) return null
    const value = Number(raw)
    return Number.isFinite(value) ? value : null
  } catch {
    return null
  }
}

export function writeLastActivity(at: number = Date.now()): void {
  try {
    globalThis.localStorage.setItem(LAST_ACTIVITY_STORAGE_KEY, String(at))
  } catch {
    // Sin almacenamiento local, el vencimiento lo aplica el servidor con el JWT.
  }
}

export function clearLastActivity(): void {
  try {
    globalThis.localStorage.removeItem(LAST_ACTIVITY_STORAGE_KEY)
  } catch {
    // ignore
  }
}
