'use client'

import { useEffect } from 'react'
import { CHAT_PRESENCE_INTERVAL_MS } from '@/constants/chat'
import { heartbeatChatPresence, leaveChatPresence } from '@/lib/chat-presence-api'

/**
 * Mientras el chat está abierto y la pestaña visible, avisa cada pocos segundos.
 * Al cerrar el chat, ocultar la pestaña o salir, retira la presencia.
 */
export function useChatPresenceHeartbeat(open: boolean) {
  useEffect(() => {
    if (!open) return

    let cancelled = false

    const announce = () => {
      if (cancelled || document.visibilityState === 'hidden') return
      heartbeatChatPresence().catch(() => undefined)
    }

    const withdraw = () => {
      leaveChatPresence().catch(() => undefined)
    }

    const onVisibility = () => {
      if (document.visibilityState === 'hidden') withdraw()
      else announce()
    }

    announce()
    const id = window.setInterval(announce, CHAT_PRESENCE_INTERVAL_MS)
    document.addEventListener('visibilitychange', onVisibility)
    window.addEventListener('pagehide', withdraw)

    return () => {
      cancelled = true
      window.clearInterval(id)
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('pagehide', withdraw)
      withdraw()
    }
  }, [open])
}
