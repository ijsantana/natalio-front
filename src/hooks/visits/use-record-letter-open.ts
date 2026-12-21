'use client'

import { useEffect, useRef } from 'react'
import { recordLetterOpen } from '@/lib/visits-api'

/**
 * Registra la apertura de la respuesta a la carta una vez cada vez que el modal pasa a abierto.
 * Al cerrarlo se habilita un nuevo registro para la próxima apertura.
 * Es solo auditoría: si falla, no se muestra nada.
 */
export function useRecordLetterOpen(open: boolean) {
  const sent = useRef(false)

  useEffect(() => {
    if (!open) {
      sent.current = false
      return
    }
    if (sent.current) return
    sent.current = true
    recordLetterOpen().catch(() => undefined)
  }, [open])
}
