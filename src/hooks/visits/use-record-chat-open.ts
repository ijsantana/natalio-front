'use client'

import { useEffect, useRef } from 'react'
import { recordChatOpen } from '@/lib/visits-api'

/**
 * Registra la apertura del chat una vez cada vez que el panel pasa a abierto.
 * Al cerrarlo se habilita un nuevo registro para la próxima apertura.
 * Es solo auditoría: si falla, no se muestra nada.
 */
export function useRecordChatOpen(open: boolean) {
  const sent = useRef(false)

  useEffect(() => {
    if (!open) {
      sent.current = false
      return
    }
    if (sent.current) return
    sent.current = true
    recordChatOpen().catch(() => undefined)
  }, [open])
}
