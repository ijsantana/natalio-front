import { z } from 'zod'
import { HOME_COUNTRY_CODE, TRIP_DESCRIPTION_MAX, TRIP_NAME_MAX } from '@/constants/trips'
import type { PlaceSuggestion, Trip } from '@/types/trip.types'

export const createTripFormSchema = z.object({
  name: z.string().trim().min(1, 'Indicá el nombre').max(TRIP_NAME_MAX),
  region: z.string().trim().min(1, 'Indicá la región').max(TRIP_NAME_MAX),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Elegí una fecha'),
  description: z.string().trim().max(TRIP_DESCRIPTION_MAX),
})

export type CreateTripFormValues = z.infer<typeof createTripFormSchema>

/** "2025-07-10" → "10 de julio de 2025". Se formatea en UTC para no correr el día. */
export function formatTripDate(date: string): string {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString('es-AR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  })
}

export function tripLabel(trip: Pick<Trip, 'name' | 'region'>): string {
  return `${trip.name} - ${trip.region}`
}

export function canDeleteTrip(
  trip: Pick<Trip, 'userId'>,
  userId: number | undefined,
  isAdmin: boolean,
): boolean {
  return isAdmin || (userId !== undefined && trip.userId === userId)
}

export function googleMapsUrl(lat: number, lng: number): string {
  return `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`
}

export interface PhotonResponse {
  features?: {
    properties: {
      osm_type?: string
      osm_id?: number
      name?: string
      city?: string
      state?: string
      country?: string
      countrycode?: string
    }
    geometry: { coordinates: [number, number] }
  }[]
}

const countryNames = new Intl.DisplayNames(['es'], { type: 'region' })

function countryName(code: string | undefined, fallback: string | undefined): string {
  if (code && /^[A-Za-z]{2}$/.test(code)) return countryNames.of(code.toUpperCase()) ?? code
  return fallback ?? ''
}

/** Convierte la respuesta de Photon en sugerencias, sin repetidos. */
export function toPlaceSuggestions(response: PhotonResponse): PlaceSuggestion[] {
  const seen = new Set<string>()
  const suggestions: PlaceSuggestion[] = []
  for (const { properties: p, geometry } of response.features ?? []) {
    if (!p.name) continue
    const country = countryName(p.countrycode, p.country)
    const isHome = p.countrycode?.toUpperCase() === HOME_COUNTRY_CODE
    const region = (isHome && p.state) || country || p.state || ''
    const key = `${p.name}|${region}`
    if (seen.has(key)) continue
    seen.add(key)
    const [lng, lat] = geometry.coordinates
    suggestions.push({
      id: `${p.osm_type ?? ''}${p.osm_id ?? key}`,
      name: p.name.slice(0, TRIP_NAME_MAX),
      region: region.slice(0, TRIP_NAME_MAX),
      detail: [...new Set([p.city, p.state, country])]
        .filter((part) => part && part !== p.name)
        .join(', '),
      lat,
      lng,
    })
  }
  return suggestions
}
