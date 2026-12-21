import { describe, expect, it } from 'vitest'
import { isSessionIdle, SESSION_IDLE_TIMEOUT_MS } from './session-idle'

describe('isSessionIdle', () => {
  const start = 1_700_000_000_000

  it('el plazo de inactividad es de 2 horas', () => {
    expect(SESSION_IDLE_TIMEOUT_MS).toBe(2 * 60 * 60 * 1000)
  })

  it('la sesión sigue activa antes de las 2 horas', () => {
    expect(isSessionIdle(start, start + SESSION_IDLE_TIMEOUT_MS - 1)).toBe(false)
  })

  it('la sesión vence al cumplir 2 horas sin actividad', () => {
    expect(isSessionIdle(start, start + SESSION_IDLE_TIMEOUT_MS)).toBe(true)
    expect(isSessionIdle(start, start + SESSION_IDLE_TIMEOUT_MS + 60_000)).toBe(true)
  })
})
