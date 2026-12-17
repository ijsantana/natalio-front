import { fetchWorkerApi } from '@/lib/worker-fetch-with-auth'
import type { Booking, BookingStatus, CreateBookingBody } from '@/types/booking.types'

export const BOOKINGS_API_PATH = '/worker-api/v1/bookings'

export interface BookingsRange {
  /** ISO 8601 (inclusivo). */
  from: string
  /** ISO 8601 (inclusivo). */
  to: string
}

export function listBookings(range: BookingsRange): Promise<Booking[]> {
  const params = new URLSearchParams({ from: range.from, to: range.to })
  return fetchWorkerApi<Booking[]>(`${BOOKINGS_API_PATH}?${params.toString()}`)
}

export function createBooking(body: CreateBookingBody): Promise<Booking> {
  return fetchWorkerApi<Booking>(BOOKINGS_API_PATH, {
    method: 'POST',
    body: JSON.stringify(body),
  })
}

export function updateBookingStatus(id: number, status: BookingStatus): Promise<Booking> {
  return fetchWorkerApi<Booking>(`${BOOKINGS_API_PATH}/${id}`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  })
}

export function deleteBooking(id: number): Promise<void> {
  return fetchWorkerApi<void>(`${BOOKINGS_API_PATH}/${id}`, { method: 'DELETE' })
}
