export const BOOKING_STATUSES = ['pending', 'accepted', 'declined'] as const
export type BookingStatus = (typeof BOOKING_STATUSES)[number]

/** Plan del calendario (`/bookings` del nat-worker). */
export interface Booking {
  id: number
  /** ISO 8601 (UTC). */
  date: string
  place: string
  conditions: string | null
  status: BookingStatus
  createdBy: number
  createdByName: string | null
  createdAt: string
  updatedAt: string
}

/** Body de `POST /bookings`. */
export interface CreateBookingBody {
  date: string
  place: string
  conditions?: string | null
}
