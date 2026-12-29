import { fetchApi } from '@/lib/api/fetchApi'
import { toPlaceSuggestions, type PhotonResponse } from '@/lib/trips/trip-utils'
import { fetchWorkerApi } from '@/lib/worker-fetch-with-auth'
import type { CreateTripBody, PlaceSuggestion, Trip } from '@/types/trip.types'

export const TRIPS_API_PATH = '/worker-api/v1/trips'
const PHOTON_API_URL = 'https://photon.komoot.io/api/'

export function listTrips(): Promise<Trip[]> {
  return fetchWorkerApi<Trip[]>(TRIPS_API_PATH)
}

/** Multipart con `image` opcional. */
export function createTrip({ image, ...fields }: CreateTripBody): Promise<Trip> {
  const form = new FormData()
  for (const [key, value] of Object.entries(fields)) form.set(key, String(value))
  if (image) form.set('image', image)
  return fetchWorkerApi<Trip>(TRIPS_API_PATH, { method: 'POST', body: form })
}

export function deleteTrip(id: number): Promise<void> {
  return fetchWorkerApi<void>(`${TRIPS_API_PATH}/${id}`, { method: 'DELETE' })
}

/** Busca lugares en Photon (OpenStreetMap). Va directo, sin el token de la app. */
export async function searchPlaces(
  query: string,
  signal?: AbortSignal,
): Promise<PlaceSuggestion[]> {
  const params = new URLSearchParams({ q: query, limit: '8', osm_tag: 'place' })
  const response = await fetchApi<PhotonResponse>(`${PHOTON_API_URL}?${params.toString()}`, {
    signal,
  })
  return toPlaceSuggestions(response).slice(0, 5)
}
