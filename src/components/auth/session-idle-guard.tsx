'use client'

import { useSession } from 'next-auth/react'
import { useEffect } from 'react'
import { endSession } from '@/lib/google-auth'
import {
  clearLastActivity,
  isSessionIdle,
  readLastActivity,
  writeLastActivity,
} from '@/lib/session-idle'

const ACTIVITY_EVENTS = ['pointerdown', 'keydown', 'scroll', 'touchstart', 'wheel'] as const
const CHECK_INTERVAL_MS = 60_000
const WRITE_THROTTLE_MS = 30_000

/**
 * Cierra la sesión si pasan 2 horas sin interacción, también con la pestaña abierta.
 * La última interacción se guarda en localStorage para compartirla entre pestañas.
 */
export function SessionIdleGuard() {
  const { status } = useSession()

  useEffect(() => {
    if (status !== 'authenticated') return

    let signingOut = false
    let lastWrite = 0

    const expire = () => {
      if (signingOut) return
      signingOut = true
      clearLastActivity()
      void endSession()
    }

    const check = () => {
      const last = readLastActivity()
      if (last !== null && isSessionIdle(last)) {
        expire()
        return true
      }
      return false
    }

    if (check()) return

    if (readLastActivity() === null) {
      writeLastActivity()
    }

    const onActivity = () => {
      if (check()) return
      const now = Date.now()
      if (now - lastWrite >= WRITE_THROTTLE_MS) {
        lastWrite = now
        writeLastActivity(now)
      }
    }

    const onVisibility = () => {
      if (document.visibilityState === 'visible') check()
    }

    for (const event of ACTIVITY_EVENTS) {
      window.addEventListener(event, onActivity, { passive: true, capture: true })
    }
    document.addEventListener('visibilitychange', onVisibility)
    const interval = window.setInterval(check, CHECK_INTERVAL_MS)

    return () => {
      for (const event of ACTIVITY_EVENTS) {
        window.removeEventListener(event, onActivity, { capture: true })
      }
      document.removeEventListener('visibilitychange', onVisibility)
      window.clearInterval(interval)
    }
  }, [status])

  return null
}
