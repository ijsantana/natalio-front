import { tz, TZDate } from '@date-fns/tz'
import { format } from 'date-fns'
import { APP_TIME_ZONE } from '@/constants/time'
import type { BookingsRange } from '@/lib/bookings-api'
import type { Booking } from '@/types/booking.types'

const inAppZone = { in: tz(APP_TIME_ZONE) }

/** `yyyy-MM-dd` de un día del calendario (componentes locales del `Date` que entrega el picker). */
export function calendarDayKey(date: Date): string {
  return format(date, 'yyyy-MM-dd')
}

/** `yyyy-MM-dd` del plan según la hora de Buenos Aires. */
export function bookingDayKey(iso: string): string {
  return format(new Date(iso), 'yyyy-MM-dd', inAppZone)
}

/** `HH:mm` del plan en hora de Buenos Aires. */
export function bookingTime(iso: string): string {
  return format(new Date(iso), 'HH:mm', inAppZone)
}

/** Planes agrupados por día de Buenos Aires, cada día en orden cronológico. */
export function groupByDay(bookings: readonly Booking[]): Map<string, Booking[]> {
  const groups = new Map<string, Booking[]>()
  for (const booking of [...bookings].sort((a, b) => a.date.localeCompare(b.date))) {
    const key = bookingDayKey(booking.date)
    groups.set(key, [...(groups.get(key) ?? []), booking])
  }
  return groups
}

/** Rango [primer instante, último instante] del mes que muestra el calendario, en hora de BA. */
export function monthRange(month: Date): BookingsRange {
  const year = month.getFullYear()
  const m = month.getMonth()
  const from = new TZDate(year, m, 1, 0, 0, 0, 0, APP_TIME_ZONE)
  const to = new TZDate(year, m + 1, 1, 0, 0, 0, 0, APP_TIME_ZONE)
  return {
    from: new Date(from.getTime()).toISOString(),
    to: new Date(to.getTime() - 1).toISOString(),
  }
}

/** Fecha (`yyyy-MM-dd`) y hora (`HH:mm`) escritas en hora de Buenos Aires → ISO UTC. */
export function toBookingIso(dateKey: string, time: string): string {
  const [year, month, day] = dateKey.split('-').map(Number)
  const [hours, minutes] = time.split(':').map(Number)
  const date = new TZDate(
    year ?? 0,
    (month ?? 1) - 1,
    day ?? 1,
    hours ?? 0,
    minutes ?? 0,
    0,
    0,
    APP_TIME_ZONE,
  )
  return new Date(date.getTime()).toISOString()
}

/** Primer día del mes de una clave `yyyy-MM-dd` (para mover el calendario a ese mes). */
export function monthOfKey(dateKey: string): Date {
  const [year, month] = dateKey.split('-').map(Number)
  return new Date(year ?? 1970, (month ?? 1) - 1, 1)
}

/** `yyyy-MM-dd` → `Date` local a mediodía (evita saltos de día por DST/TZ). */
export function dateFromKey(dateKey: string): Date {
  const [year, month, day] = dateKey.split('-').map(Number)
  return new Date(year ?? 1970, (month ?? 1) - 1, day ?? 1, 12)
}
