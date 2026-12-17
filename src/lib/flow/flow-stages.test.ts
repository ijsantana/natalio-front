import { describe, expect, it } from 'vitest'
import {
  canAccessStage,
  FIRST_STAGE,
  nextStage,
  parseStoredStage,
  reachedAfterCompleting,
} from './flow-stages'

describe('flow-stages', () => {
  it('no permite entrar a una etapa posterior sin completar la anterior', () => {
    expect(canAccessStage('inicio', 'trivia')).toBe(false)
    expect(canAccessStage('trivia', 'perdon')).toBe(false)
    expect(canAccessStage('perdon', 'espacio')).toBe(false)
  })

  it('permite la etapa alcanzada y las anteriores', () => {
    expect(canAccessStage('perdon', 'perdon')).toBe(true)
    expect(canAccessStage('espacio', 'inicio')).toBe(true)
  })

  it('completar una etapa desbloquea solo la siguiente', () => {
    expect(reachedAfterCompleting('inicio', 'inicio')).toBe('trivia')
    expect(reachedAfterCompleting('trivia', 'trivia')).toBe('perdon')
    expect(reachedAfterCompleting('perdon', 'perdon')).toBe('espacio')
  })

  it('completar una etapa vieja no hace retroceder el avance', () => {
    expect(reachedAfterCompleting('perdon', 'inicio')).toBe('perdon')
    expect(reachedAfterCompleting('espacio', 'espacio')).toBe('espacio')
  })

  it('nextStage devuelve null en la última etapa', () => {
    expect(nextStage('perdon')).toBe('espacio')
    expect(nextStage('espacio')).toBeNull()
  })

  it('parseStoredStage ignora valores inválidos', () => {
    expect(parseStoredStage('perdon')).toBe('perdon')
    expect(parseStoredStage('hack')).toBe(FIRST_STAGE)
    expect(parseStoredStage(null)).toBe(FIRST_STAGE)
  })
})
