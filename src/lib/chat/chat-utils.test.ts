import { describe, expect, it } from 'vitest'
import type { ChatMessage } from '@/types/message.types'
import {
  computeSheetLayout,
  formatMessageTime,
  formatPublicationDateTime,
  lastRealId,
  mergeMessages,
  replaceVisibleMessages,
} from './chat-utils'

const msg = (id: number, extra: Partial<ChatMessage> = {}): ChatMessage => ({
  id,
  message: `m${id}`,
  userName: 'Ana',
  userId: 1,
  date: '2027-03-10T12:00:00.000Z',
  ...extra,
})

describe('lastRealId', () => {
  it('devuelve el mayor id confirmado e ignora pendientes', () => {
    expect(lastRealId([msg(3), msg(7), msg(-1, { pending: true })])).toBe(7)
    expect(lastRealId([msg(-1, { pending: true })])).toBeUndefined()
    expect(lastRealId(undefined)).toBeUndefined()
  })
})

describe('replaceVisibleMessages', () => {
  it('quita los mensajes que ya no están en la lista visible', () => {
    const next = replaceVisibleMessages([msg(1), msg(2), msg(3)], [msg(1), msg(3)])
    expect(next.map((m) => m.id)).toEqual([1, 3])
  })

  it('conserva los pendientes al final', () => {
    const next = replaceVisibleMessages([msg(1), msg(-2, { pending: true })], [msg(1)])
    expect(next.map((m) => m.id)).toEqual([1, -2])
  })
})

describe('mergeMessages', () => {
  it('agrega los nuevos, ordena por id y evita duplicados', () => {
    const merged = mergeMessages([msg(1), msg(2)], [msg(2, { message: 'editado' }), msg(3)])
    expect(merged.map((m) => m.id)).toEqual([1, 2, 3])
    expect(merged[1]?.message).toBe('editado')
  })

  it('conserva los pendientes al final aunque lleguen mensajes nuevos', () => {
    const pending = msg(-5, { pending: true })
    const merged = mergeMessages([msg(1), pending], [msg(2)])
    expect(merged.map((m) => m.id)).toEqual([1, 2, -5])
  })

  it('funciona sin datos previos', () => {
    expect(mergeMessages(undefined, [msg(2), msg(1)]).map((m) => m.id)).toEqual([1, 2])
  })
})

describe('formatMessageTime', () => {
  const now = new Date('2027-03-10T20:00:00Z') // 17:00 en Buenos Aires

  it('hoy muestra solo la hora en hora argentina (UTC-3)', () => {
    expect(formatMessageTime('2027-03-10T12:30:00Z', now)).toBe('09:30')
  })

  it('otro día muestra día/mes y hora', () => {
    expect(formatMessageTime('2027-03-09T12:30:00Z', now)).toBe('09/03 09:30')
  })

  it('usa el día de Buenos Aires, no el UTC (01:00Z de mañana sigue siendo hoy allá)', () => {
    expect(formatMessageTime('2027-03-11T01:00:00Z', now)).toBe('22:00')
  })

  it('fecha inválida → vacío', () => {
    expect(formatMessageTime('nope', now)).toBe('')
  })
})

describe('formatPublicationDateTime', () => {
  it('siempre muestra día/mes/año y hora en Buenos Aires', () => {
    expect(formatPublicationDateTime('2027-03-10T12:30:00Z')).toBe('10/03/2027 09:30')
  })

  it('fecha inválida → vacío', () => {
    expect(formatPublicationDateTime('nope')).toBe('')
  })
})

describe('computeSheetLayout', () => {
  it('sin teclado: pegado abajo y 90% del alto visible (máx. 640)', () => {
    expect(computeSheetLayout({ height: 800, offsetTop: 0 }, 800)).toEqual({
      bottom: 0,
      height: 640,
    })
    expect(computeSheetLayout({ height: 600, offsetTop: 0 }, 600)).toEqual({
      bottom: 0,
      height: 540,
    })
  })

  it('con teclado (viewport visual más chico) queda encima del teclado', () => {
    expect(computeSheetLayout({ height: 400, offsetTop: 0 }, 800)).toEqual({
      bottom: 400,
      height: 360,
    })
  })

  it('con el viewport desplazado por el teclado en iOS compensa offsetTop', () => {
    expect(computeSheetLayout({ height: 400, offsetTop: 100 }, 800)).toEqual({
      bottom: 300,
      height: 360,
    })
  })
})
