'use client'

import { useEffect, useState } from 'react'
import { computeSheetLayout, type SheetLayout } from '@/lib/chat/chat-utils'

/**
 * Layout del panel según el viewport visual (teclado virtual). `null` si el navegador no expone
 * `visualViewport`: entonces el panel usa su altura CSS por defecto.
 */
export function useSheetLayout(active: boolean): SheetLayout | null {
  const [layout, setLayout] = useState<SheetLayout | null>(null)

  useEffect(() => {
    const viewport = window.visualViewport
    if (!active || !viewport) return

    const update = () =>
      setLayout(
        computeSheetLayout(
          { height: viewport.height, offsetTop: viewport.offsetTop },
          window.innerHeight,
        ),
      )
    update()
    viewport.addEventListener('resize', update)
    viewport.addEventListener('scroll', update)
    return () => {
      viewport.removeEventListener('resize', update)
      viewport.removeEventListener('scroll', update)
      setLayout(null)
    }
  }, [active])

  return layout
}
