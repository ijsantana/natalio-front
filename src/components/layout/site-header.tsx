'use client'

import { useSession } from 'next-auth/react'
import { CurrentUserBadge } from '@/components/auth/current-user-badge'
import { APP_TITLE, HEADER_IMAGE_ALT, HEADER_IMAGE_URL } from '@/constants/messages'

/**
 * Header global (root layout): imagen de marca a la izquierda, título fijo centrado y, con sesión iniciada,
 * el usuario y "Cerrar sesión" arriba a la derecha. Se muestra en todas las pantallas.
 */
export function SiteHeader() {
  const { status } = useSession()

  return (
    <header
      data-slot="site-header"
      className="grid grid-cols-[1fr_auto_1fr] items-start gap-3 pt-[max(0.5rem,env(safe-area-inset-top))] pr-[max(0.75rem,env(safe-area-inset-right))] pb-1 pl-[max(1.5rem,env(safe-area-inset-left))] sm:pl-16"
    >
      <div className="flex min-w-0 justify-start">
        {HEADER_IMAGE_URL ? (
          // URL pública (R2 o public/) definida en constants/messages.ts (sin optimizador de Next).
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={HEADER_IMAGE_URL}
            alt={HEADER_IMAGE_ALT}
            className="h-28 w-auto shrink-0 object-contain sm:h-32"
          />
        ) : (
          <div
            aria-hidden
            className="bg-muted text-muted-foreground flex h-28 w-40 shrink-0 items-center justify-center rounded-lg text-sm sm:h-32"
          >
            Imagen
          </div>
        )}
      </div>

      <p className="self-center text-center font-[family-name:var(--font-title)] text-3xl text-balance sm:text-5xl">
        {APP_TITLE}
      </p>

      <div className="flex min-w-0 justify-end">
        {status === 'authenticated' && <CurrentUserBadge />}
      </div>
    </header>
  )
}
