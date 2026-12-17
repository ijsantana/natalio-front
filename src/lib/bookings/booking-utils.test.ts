import { describe, expect, it } from 'vitest'
import type { Booking } from '@/types/booking.types'
import {
  bookingDayKey,
  bookingTime,
  calendarDayKey,
  groupByDay,
  monthOfKey,
  monthRange,
  toBookingIso,
} from './booking-utils'
import { createPlanFormSchema, toCreateBookingBody } from './booking-form'

const booking = (id: number, date: string): Booking => ({
  id,
  date,
  place: `p${id}`,
  conditions: null,
  status: 'pending',
  createdBy: 1,
  createdByName: 'Ana',
  createdAt: date,
  updatedAt: date,
})

describe('día y hora en Buenos Aires', () => {
  it('un plan a las 01:00Z cae el día anterior en BA (UTC-3)', () => {
    expect(bookingDayKey('2027-03-11T01:00:00Z')).toBe('2027-03-10')
    expect(bookingTime('2027-03-11T01:00:00Z')).toBe('22:00')
  })

  it('calendarDayKey usa la fecha local del picker', () => {
    expect(calendarDayKey(new Date(2027, 2, 5, 12))).toBe('2027-03-05')
  })
})

describe('toBookingIso', () => {
  it('interpreta fecha+hora como hora de Buenos Aires (UTC-3)', () => {
    expect(toBookingIso('2027-03-10', '21:30')).toBe('2027-03-11T00:30:00.000Z')
    expect(toBookingIso('2027-03-10', '00:00')).toBe('2027-03-10T03:00:00.000Z')
  })
})

describe('monthRange', () => {
  it('cubre desde el primer instante hasta el último del mes en BA', () => {
    expect(monthRange(new Date(2027, 2, 15))).toEqual({
      from: '2027-03-01T03:00:00.000Z',
      to: '2027-04-01T02:59:59.999Z',
    })
  })

  it('maneja el cambio de año', () => {
    expect(monthRange(new Date(2027, 11, 1))).toEqual({
      from: '2027-12-01T03:00:00.000Z',
      to: '2028-01-01T02:59:59.999Z',
    })
  })
})

describe('groupByDay', () => {
  it('agrupa por día de BA y ordena cronológicamente dentro del día', () => {
    const groups = groupByDay([
      booking(1, '2027-03-11T01:00:00Z'), // 10/03 22:00 BA
      booking(2, '2027-03-10T15:00:00Z'), // 10/03 12:00 BA
      booking(3, '2027-03-12T15:00:00Z'),
    ])
    expect([...groups.keys()]).toEqual(['2027-03-10', '2027-03-12'])
    expect(groups.get('2027-03-10')?.map((b) => b.id)).toEqual([2, 1])
  })
})

describe('monthOfKey', () => {
  it('devuelve el primer día del mes', () => {
    const month = monthOfKey('2027-07-23')
    expect([month.getFullYear(), month.getMonth(), month.getDate()]).toEqual([2027, 6, 1])
  })
})

describe('createPlanFormSchema', () => {
  const valid = { date: '2027-03-10', time: '21:30', place: ' Café ', conditions: '' }

  it('acepta valores válidos', () => {
    expect(createPlanFormSchema.safeParse(valid).success).toBe(true)
  })

  it('fecha, hora y lugar son obligatorios', () => {
    const result = createPlanFormSchema.safeParse({
      date: '',
      time: '',
      place: '  ',
      conditions: '',
    })
    expect(result.success).toBe(false)
    const fields = result.error?.issues.map((i) => i.path[0])
    expect(fields).toEqual(expect.arrayContaining(['date', 'time', 'place']))
  })

  it('rechaza horas inválidas y textos demasiado largos', () => {
    expect(createPlanFormSchema.safeParse({ ...valid, time: '24:00' }).success).toBe(false)
    expect(createPlanFormSchema.safeParse({ ...valid, place: 'a'.repeat(201) }).success).toBe(false)
    expect(createPlanFormSchema.safeParse({ ...valid, conditions: 'a'.repeat(1001) }).success).toBe(
      false,
    )
  })
})

describe('toCreateBookingBody', () => {
  it('convierte a ISO UTC, recorta y manda null si no hay condiciones', () => {
    expect(
      toCreateBookingBody({ date: '2027-03-10', time: '21:30', place: ' Café ', conditions: '  ' }),
    ).toEqual({ date: '2027-03-11T00:30:00.000Z', place: 'Café', conditions: null })
    expect(
      toCreateBookingBody({
        date: '2027-03-10',
        time: '09:00',
        place: 'Cine',
        conditions: ' Paraguas ',
      }).conditions,
    ).toBe('Paraguas')
  })
})
