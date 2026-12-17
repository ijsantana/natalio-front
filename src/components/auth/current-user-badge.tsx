'use client'

import { Button } from '@/components/ui/button'
import { useCurrentUser } from '@/hooks/users/use-current-user'
import { endSession } from '@/lib/google-auth'

/** Nombre del usuario logueado + cierre de sesión (el rol no se muestra). */
export function CurrentUserBadge() {
  const { user, isLoading } = useCurrentUser()

  if (isLoading) {
    return <p className="text-muted-foreground text-sm">Cargando usuario...</p>
  }

  return (
    <div className="flex flex-wrap items-center justify-end gap-x-3 gap-y-1 text-right text-sm">
      {user && <span>{user.displayName ?? user.email}</span>}
      <Button variant="outline" size="sm" onClick={() => void endSession()}>
        Cerrar sesión
      </Button>
    </div>
  )
}
