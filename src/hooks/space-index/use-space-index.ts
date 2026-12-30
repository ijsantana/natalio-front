'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { SPACE_INDEX_ITEMS } from '@/constants/space-index'
import { findActiveSection, SECTION_GAP_PX, sectionScrollTop } from '@/lib/space-index/space-index'

/** Margen extra para que una sección recién alcanzada cuente como activa. */
const ACTIVE_TOLERANCE_PX = 24
const USER_SCROLL_EVENTS = ['wheel', 'touchstart', 'keydown', 'pointerdown'] as const

function scrollBehavior(): ScrollBehavior {
  return globalThis.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
}

/** Sigue la sección visible de /espacio y permite saltar a cualquiera desde el índice. */
export function useSpaceIndex() {
  const navRef = useRef<HTMLElement>(null)
  const listRef = useRef<HTMLDivElement>(null)
  /** Tras un clic se mantiene esa sección marcada hasta que el usuario vuelva a scrollear. */
  const lockedRef = useRef(false)
  const [activeId, setActiveId] = useState<string | null>(null)

  useEffect(() => {
    const update = () => {
      if (lockedRef.current) return
      const sections = SPACE_INDEX_ITEMS.flatMap(({ id }) => {
        const element = document.getElementById(id)
        return element ? [{ id, top: element.getBoundingClientRect().top }] : []
      })
      const barHeight = navRef.current?.offsetHeight ?? 0
      const { scrollHeight } = document.documentElement
      const atBottom =
        globalThis.scrollY > 0 && globalThis.scrollY + globalThis.innerHeight >= scrollHeight - 2
      setActiveId(
        findActiveSection(sections, barHeight + SECTION_GAP_PX + ACTIVE_TOLERANCE_PX, atBottom),
      )
    }
    const unlock = () => {
      lockedRef.current = false
    }

    update()
    globalThis.addEventListener('scroll', update, { passive: true })
    globalThis.addEventListener('resize', update)
    USER_SCROLL_EVENTS.forEach((type) =>
      globalThis.addEventListener(type, unlock, { passive: true }),
    )
    return () => {
      globalThis.removeEventListener('scroll', update)
      globalThis.removeEventListener('resize', update)
      USER_SCROLL_EVENTS.forEach((type) => globalThis.removeEventListener(type, unlock))
    }
  }, [])

  // En mobile la barra se desplaza en horizontal: mantiene visible el acceso activo.
  useEffect(() => {
    const list = listRef.current
    const item = activeId ? list?.querySelector<HTMLElement>(`[href="#${activeId}"]`) : null
    if (!list || !item) return
    list.scrollTo({
      left: item.offsetLeft - (list.clientWidth - item.offsetWidth) / 2,
      behavior: scrollBehavior(),
    })
  }, [activeId])

  const goTo = useCallback((id: string) => {
    const element = document.getElementById(id)
    if (!element) return
    lockedRef.current = true
    setActiveId(id)
    globalThis.scrollTo({
      top: sectionScrollTop(
        element.getBoundingClientRect().top,
        globalThis.scrollY,
        navRef.current?.offsetHeight ?? 0,
      ),
      behavior: scrollBehavior(),
    })
    // El foco acompaña al salto para quien navega con teclado o lector de pantalla.
    element.tabIndex = -1
    element.style.outline = 'none'
    element.focus({ preventScroll: true })
  }, [])

  return { navRef, listRef, activeId, goTo }
}
