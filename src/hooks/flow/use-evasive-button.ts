'use client'

import { useCallback, useEffect, useLayoutEffect, useState, type RefObject } from 'react'
import { pickEvasivePosition, type Point, type Rect } from '@/lib/evasive/evasive-position'

const MARGIN = 12

interface UseEvasiveButtonOptions {
  /** Área delimitada dentro de la cual puede moverse el botón. */
  containerRef: RefObject<HTMLElement | null>
  /** El botón evasivo. */
  buttonRef: RefObject<HTMLElement | null>
  /** Elementos que el botón no debe tapar (p. ej. el botón Sí y el mensaje). */
  avoidRefs: RefObject<HTMLElement | null>[]
}

function relativeRect(element: HTMLElement, container: DOMRect): Rect {
  const r = element.getBoundingClientRect()
  return { x: r.left - container.left, y: r.top - container.top, width: r.width, height: r.height }
}

/**
 * Botón que escapa: se reubica al azar dentro del contenedor cuando el puntero, el dedo
 * o el foco se acercan, y se recalcula al cambiar el tamaño. Devuelve `position` (px,
 * relativa al contenedor; `null` hasta medir) y `handlers` para esparcir en el botón.
 */
export function useEvasiveButton({ containerRef, buttonRef, avoidRefs }: UseEvasiveButtonOptions) {
  const [position, setPosition] = useState<Point | null>(null)

  const relocate = useCallback(
    (placeAfterFirstAvoid = false) => {
      const container = containerRef.current
      const button = buttonRef.current
      if (!container || !button) {
        return
      }
      const box = container.getBoundingClientRect()
      const buttonBox = button.getBoundingClientRect()
      const zones = avoidRefs.flatMap((ref) =>
        ref.current ? [relativeRect(ref.current, box)] : [],
      )

      if (placeAfterFirstAvoid && zones[0]) {
        // Posición inicial: a la derecha del primer elemento (el botón Sí).
        const anchor = zones[0]
        setPosition({ x: anchor.x + anchor.width + 12, y: anchor.y })
        return
      }

      // Evita también la posición actual para que el botón realmente se aleje del cursor.
      const current = relativeRect(button, box)
      setPosition(
        pickEvasivePosition({
          container: { width: box.width, height: box.height },
          button: { width: buttonBox.width, height: buttonBox.height },
          margin: MARGIN,
          avoid: [...zones, current],
        }),
      )
    },
    [containerRef, buttonRef, avoidRefs],
  )

  useLayoutEffect(() => {
    relocate(true)
  }, [relocate])

  useEffect(() => {
    const container = containerRef.current
    if (!container) {
      return
    }
    const observer = new ResizeObserver(() => relocate(true))
    observer.observe(container)
    return () => observer.disconnect()
  }, [containerRef, relocate])

  const move = useCallback(() => relocate(), [relocate])

  return {
    position,
    handlers: {
      onPointerEnter: move,
      onTouchStart: move,
      onFocus: move,
    },
  }
}
