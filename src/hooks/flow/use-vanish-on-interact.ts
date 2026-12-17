'use client'

import { useState } from 'react'

/**
 * Hace que un elemento "desaparezca" al acercarse (mouse, toque o foco por teclado)
 * y no vuelva a ser accionable. Uso: esparcir `handlers` sobre el botón y leer `vanished`.
 */
export function useVanishOnInteract() {
  const [vanished, setVanished] = useState(false)

  const vanish = () => setVanished(true)

  return {
    vanished,
    handlers: {
      onPointerEnter: vanish,
      onTouchStart: vanish,
      onFocus: vanish,
    },
  }
}
