'use client'

import { useEffect, useRef } from 'react'
import { recordLoginPageVisit } from '@/lib/visits-api'

/**
 * Registra la apertura de /login una vez por carga. Es solo auditoría:
 * si falla, la pantalla sigue igual.
 */
export function useRecordLoginPageVisit() {
  const sent = useRef(false)

  useEffect(() => {
    if (sent.current) return
    sent.current = true
    recordLoginPageVisit().catch(() => undefined)
  }, [])
}
