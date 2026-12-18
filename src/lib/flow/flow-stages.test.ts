import { describe, expect, it } from 'vitest'
import {
  canAccessStage,
  FIRST_STAGE,
  nextStage,
  parseStoredStage,
  reachedAfterCompleting,
} from './flow-stages'

describe('flow-stages', () => {
  it('no deja saltar etapas', () => {
    expect(canAccessStage('inicio', 'perdon')).toBe(false)
    expect(canAccessStage('perdon', 'espacio')).toBe(false)
  })

  it('deja volver a etapas ya alcanzadas', () => {
    expect(canAccessStage('perdon', 'perdon')).toBe(true)
    expect(canAccessStage('espacio', 'inicio')).toBe(true)
  })

  it('al completar desbloquea la siguiente', () => {
    expect(reachedAfterCompleting('inicio', 'inicio')).toBe('perdon')
    expect(reachedAfterCompleting('perdon', 'perdon')).toBe('espacio')
  })

  it('no retrocede si ya se había llegado más lejos', () => {
    expect(reachedAfterCompleting('perdon', 'inicio')).toBe('perdon')
    expect(reachedAfterCompleting('espacio', 'espacio')).toBe('espacio')
  })

  it('nextStage devuelve null en la última etapa', () => {
    expect(nextStage('perdon')).toBe('espacio')
    expect(nextStage('espacio')).toBeNull()
  })

  it('parseStoredStage ignora valores inválidos y mapea trivia legacy', () => {
    expect(parseStoredStage('perdon')).toBe('perdon')
    expect(parseStoredStage('trivia')).toBe('perdon')
    expect(parseStoredStage('hack')).toBe(FIRST_STAGE)
    expect(parseStoredStage(null)).toBe(FIRST_STAGE)
  })
})
