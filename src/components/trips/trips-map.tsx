'use client'

import 'leaflet/dist/leaflet.css'
import type { Map as LeafletMap } from 'leaflet'
import { useEffect, useRef, useState, type Dispatch } from 'react'
import { tripLabel } from '@/lib/trips/trip-utils'
import { cn } from '@/lib/utils'
import type { Trip } from '@/types/trip.types'

const SINGLE_TRIP_ZOOM = 11
const MAX_FIT_ZOOM = 10

/** Mapa Leaflet + OpenStreetMap. Leaflet se carga en el cliente porque usa `window`. */
export function TripsMap({
  trips,
  onSelect,
  label,
  className,
}: {
  trips: Trip[]
  onSelect?: Dispatch<Trip>
  label: string
  className?: string
}) {
  const containerRef = useRef<HTMLDivElement>(null)
  const onSelectRef = useRef(onSelect)
  const [failed, setFailed] = useState(false)
  const selectable = onSelect !== undefined

  useEffect(() => {
    onSelectRef.current = onSelect
  }, [onSelect])

  useEffect(() => {
    let cancelled = false
    let map: LeafletMap | null = null
    let observer: ResizeObserver | null = null

    import('leaflet')
      .then(({ default: L }) => {
        const container = containerRef.current
        if (cancelled || !container) return

        map = L.map(container, { scrollWheelZoom: false })
        L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
          maxZoom: 19,
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        }).addTo(map)

        const icon = L.divIcon({
          className: '',
          html: '<span class="bg-primary border-primary-foreground block size-5 rounded-full border-2 shadow-md"></span>',
          iconSize: [20, 20],
          iconAnchor: [10, 10],
        })

        for (const trip of trips) {
          const title = tripLabel(trip)
          const marker = L.marker([trip.lat, trip.lng], {
            icon,
            title,
            alt: title,
            keyboard: selectable,
          }).addTo(map)
          if (selectable) {
            // Nodo de texto: Leaflet interpreta los strings como HTML.
            const tooltip = document.createElement('span')
            tooltip.textContent = title
            marker.bindTooltip(tooltip, { direction: 'top', offset: [0, -10] })
            marker.on('click', () => onSelectRef.current?.(trip))
          }
        }

        const [first] = trips
        if (!first) {
          map.setView([0, 0], 2)
        } else if (trips.length === 1) {
          map.setView([first.lat, first.lng], SINGLE_TRIP_ZOOM)
        } else {
          map.fitBounds(L.latLngBounds(trips.map((trip) => [trip.lat, trip.lng])), {
            padding: [32, 32],
            maxZoom: MAX_FIT_ZOOM,
          })
        }

        observer = new ResizeObserver(() => map?.invalidateSize())
        observer.observe(container)
      })
      .catch(() => {
        if (!cancelled) setFailed(true)
      })

    return () => {
      cancelled = true
      observer?.disconnect()
      map?.remove()
    }
  }, [trips, selectable])

  return (
    // `isolate` encierra los z-index de Leaflet para que no tapen modales ni el chat.
    <div
      data-slot="trips-map"
      role="region"
      aria-label={label}
      className={cn('bg-muted relative isolate h-72 w-full overflow-hidden rounded-lg', className)}
    >
      <div ref={containerRef} className="size-full" />
      {failed && (
        <p role="alert" className="text-destructive absolute inset-0 p-4 text-sm">
          No se pudo cargar el mapa.
        </p>
      )}
    </div>
  )
}
