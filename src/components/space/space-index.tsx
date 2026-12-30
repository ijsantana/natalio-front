'use client'

import { Button } from '@/components/ui/button'
import { SPACE_INDEX_ITEMS, SPACE_INDEX_LABEL } from '@/constants/space-index'
import { useSpaceIndex } from '@/hooks/space-index/use-space-index'

/** Índice de secciones de /espacio: queda fijo arriba al hacer scroll. */
export function SpaceIndex() {
  const { navRef, listRef, activeId, goTo } = useSpaceIndex()

  return (
    <nav
      ref={navRef}
      data-slot="space-index"
      aria-label={SPACE_INDEX_LABEL}
      className="bg-background/90 sticky top-0 z-30 -mx-4 border-b px-2 pt-[max(0.5rem,env(safe-area-inset-top))] pb-2 backdrop-blur sm:-mx-6 sm:rounded-b-lg lg:-mx-16"
    >
      <div
        ref={listRef}
        className="relative [scrollbar-width:none] overflow-x-auto [&::-webkit-scrollbar]:hidden"
      >
        <ul className="mx-auto flex w-max gap-1 p-0.5 sm:gap-0">
          {SPACE_INDEX_ITEMS.map(({ id, label }) => {
            const active = id === activeId
            return (
              <li key={id} className="shrink-0">
                <Button
                  asChild
                  size="sm"
                  variant={active ? 'default' : 'ghost'}
                  className="font-handwritten rounded-full px-3.5 text-2xl leading-none font-normal sm:px-2.5"
                >
                  <a
                    href={`#${id}`}
                    aria-current={active ? 'location' : undefined}
                    onClick={(event) => {
                      event.preventDefault()
                      goTo(id)
                    }}
                  >
                    {label}
                  </a>
                </Button>
              </li>
            )
          })}
        </ul>
      </div>
    </nav>
  )
}
