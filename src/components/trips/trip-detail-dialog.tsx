'use client'

import { ExternalLink, Trash2 } from 'lucide-react'
import { useMemo, useState } from 'react'
import { ConfirmDeleteDialog } from '@/components/shared/confirm-delete-dialog'
import { TripsMap } from '@/components/trips/trips-map'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { useDeleteTrip } from '@/hooks/trips/use-delete-trip'
import { useCurrentUser } from '@/hooks/users/use-current-user'
import { extractErrorMessage } from '@/lib/api/fetchApi'
import { canDeleteTrip, formatTripDate, googleMapsUrl, tripLabel } from '@/lib/trips/trip-utils'
import type { Trip } from '@/types/trip.types'

export function TripDetailDialog({ trip, onClose }: { trip: Trip; onClose: () => void }) {
  const { user, isAdmin } = useCurrentUser()
  const remove = useDeleteTrip()
  const [confirming, setConfirming] = useState(false)
  const mapTrips = useMemo(() => [trip], [trip])
  const label = tripLabel(trip)

  return (
    <Dialog open onOpenChange={(next) => !next && onClose()}>
      <DialogContent
        aria-describedby={undefined}
        data-slot="trip-detail-dialog"
        className="max-h-[90dvh] overflow-y-auto overscroll-contain sm:max-w-xl"
      >
        <DialogHeader>
          <DialogTitle className="leading-tight break-words">{label}</DialogTitle>
          <p className="text-muted-foreground text-sm">
            <time dateTime={trip.date}>{formatTripDate(trip.date)}</time>
          </p>
        </DialogHeader>

        {trip.image && (
          // eslint-disable-next-line @next/next/no-img-element -- URLs de R2
          <img
            src={trip.image}
            alt={label}
            className="bg-muted max-h-80 w-full rounded-lg object-contain"
          />
        )}
        {trip.description && (
          <p className="text-sm break-words whitespace-pre-line">{trip.description}</p>
        )}

        <TripsMap trips={mapTrips} label={`Mapa de ${label}`} className="h-60" />
        <a
          href={googleMapsUrl(trip.lat, trip.lng)}
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary inline-flex items-center gap-1.5 justify-self-start text-sm hover:underline"
        >
          <ExternalLink className="size-4" />
          Abrir en Google Maps
        </a>

        <DialogFooter>
          {canDeleteTrip(trip, user?.id, isAdmin) && (
            <Button type="button" variant="destructive" onClick={() => setConfirming(true)}>
              <Trash2 />
              Eliminar
            </Button>
          )}
          <Button type="button" variant="outline" onClick={onClose}>
            Cerrar
          </Button>
        </DialogFooter>

        <ConfirmDeleteDialog
          open={confirming}
          title={`¿Eliminar ${label}?`}
          pending={remove.isPending}
          errorMessage={remove.error ? extractErrorMessage(remove.error) : null}
          onConfirm={() => remove.mutate(trip.id, { onSuccess: onClose })}
          onCancel={() => {
            if (remove.isPending) return
            remove.reset()
            setConfirming(false)
          }}
        />
      </DialogContent>
    </Dialog>
  )
}
