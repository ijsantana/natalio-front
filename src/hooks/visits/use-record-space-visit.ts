'use client'

import { useEffect, useRef } from 'react'
import { recordSpaceVisit } from '@/lib/visits-api'

/**
 * Registra una visita a /espacio al montar la pantalla (una vez por carga, aunque React
 * monte el efecto dos veces en desarrollo). Es solo auditoría: si falla, no se muestra nada.
 */
export function useRecordSpaceVisit() {
  const sent = useRef(false)

  useEffect(() => {
    if (sent.current) return
    sent.current = true
    recordSpaceVisit().catch(() => undefined)
  }, [])
}
