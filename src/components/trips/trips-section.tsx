'use client'

import { MapPin, Plus } from 'lucide-react'
import { useState } from 'react'
import { CreateTripDialog } from '@/components/trips/create-trip-dialog'
import { TripDetailDialog } from '@/components/trips/trip-detail-dialog'
import { TripsMap } from '@/components/trips/trips-map'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import {
  TRIP_ADD_LABEL,
  TRIPS_DESCRIPTION,
  TRIPS_EMPTY_MESSAGE,
  TRIPS_TITLE,
} from '@/constants/trips'
import { useTrips } from '@/hooks/trips/use-trips'
import { extractErrorMessage } from '@/lib/api/fetchApi'
import { formatTripDate, tripLabel } from '@/lib/trips/trip-utils'
import type { Trip } from '@/types/trip.types'

export function TripsSection() {
  const { data: trips, isLoading, error } = useTrips()
  const [createOpen, setCreateOpen] = useState(false)
  const [selected, setSelected] = useState<Trip | null>(null)

  return (
    <section data-slot="trips" aria-label={TRIPS_TITLE} className="flex flex-col gap-6">
      <div className="flex flex-col items-center gap-4">
        <h2 className="font-handwritten text-center text-3xl text-balance sm:text-4xl">
          {TRIPS_TITLE}
        </h2>
        <p className="font-handwritten text-center text-2xl text-balance">{TRIPS_DESCRIPTION}</p>
        <Button type="button" onClick={() => setCreateOpen(true)}>
          <Plus />
          {TRIP_ADD_LABEL}
        </Button>
      </div>

      {isLoading && <p className="text-muted-foreground text-center text-sm">Cargando viajes…</p>}
      {error !== null && (
        <p role="alert" className="text-destructive text-center text-sm">
          {extractErrorMessage(error)}
        </p>
      )}
      {trips?.length === 0 && (
        <p className="text-muted-foreground text-center text-sm">{TRIPS_EMPTY_MESSAGE}</p>
      )}

      {trips && trips.length > 0 && (
        <Card className="p-3 sm:p-5">
          <TripsMap
            trips={trips}
            onSelect={setSelected}
            label="Mapa de viajes"
            className="h-72 sm:h-96"
          />
          <ul className="grid gap-2 sm:grid-cols-2">
            {trips.map((trip) => (
              <li key={trip.id} className="min-w-0">
                <Button
                  type="button"
                  variant="outline"
                  data-slot="trip-item"
                  onClick={() => setSelected(trip)}
                  className="h-auto w-full justify-start gap-3 rounded-lg p-2 text-left whitespace-normal"
                >
                  {trip.image ? (
                    // eslint-disable-next-line @next/next/no-img-element -- URLs de R2
                    <img
                      src={trip.image}
                      alt=""
                      loading="lazy"
                      className="size-14 shrink-0 rounded-md object-cover"
                    />
                  ) : (
                    <span className="bg-muted text-muted-foreground flex size-14 shrink-0 items-center justify-center rounded-md">
                      <MapPin />
                    </span>
                  )}
                  <span className="flex min-w-0 flex-col gap-0.5">
                    <span className="break-words">{tripLabel(trip)}</span>
                    <span className="text-muted-foreground text-xs font-normal">
                      {formatTripDate(trip.date)}
                    </span>
                  </span>
                </Button>
              </li>
            ))}
          </ul>
        </Card>
      )}

      <CreateTripDialog open={createOpen} onOpenChange={setCreateOpen} />
      {selected && (
        <TripDetailDialog key={selected.id} trip={selected} onClose={() => setSelected(null)} />
      )}
    </section>
  )
}
