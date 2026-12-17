import { z } from 'zod'
import { toBookingIso } from '@/lib/bookings/booking-utils'
import type { CreateBookingBody } from '@/types/booking.types'

export const PLACE_MAX_LENGTH = 200
export const CONDITIONS_MAX_LENGTH = 1000

/** Formulario del modal "Nuevo plan" (valores como los entregan los inputs). */
export const createPlanFormSchema = z.object({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Elegí una fecha'),
  time: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, 'Elegí una hora'),
  place: z
    .string()
    .trim()
    .min(1, 'Indicá el lugar')
    .max(PLACE_MAX_LENGTH, `Máximo ${PLACE_MAX_LENGTH} caracteres`),
  conditions: z
    .string()
    .trim()
    .max(CONDITIONS_MAX_LENGTH, `Máximo ${CONDITIONS_MAX_LENGTH} caracteres`),
})

export type CreatePlanFormValues = z.infer<typeof createPlanFormSchema>

/** Valores del formulario → body del worker (hora de BA a ISO; condiciones vacías se omiten). */
export function toCreateBookingBody(values: CreatePlanFormValues): CreateBookingBody {
  const conditions = values.conditions.trim()
  return {
    date: toBookingIso(values.date, values.time),
    place: values.place.trim(),
    conditions: conditions === '' ? null : conditions,
  }
}
