export const bookingsKeys = {
  all: ['bookings'] as const,
  /** `from`/`to` ISO del mes visible. */
  range: (from: string, to: string) => [...bookingsKeys.all, 'range', from, to] as const,
}
