'use client'

import { useEffect, useRef } from 'react'
import { recordTriviaVisit } from '@/lib/visits-api'

/**
 * Registra la entrada a la trivia al montar la pantalla (una vez por carga, aunque React
 * monte el efecto dos veces en desarrollo). Es solo auditoría: si falla, no se muestra nada.
 */
export function useRecordTriviaVisit() {
  const sent = useRef(false)

  useEffect(() => {
    if (sent.current) return
    sent.current = true
    recordTriviaVisit().catch(() => undefined)
  }, [])
}
