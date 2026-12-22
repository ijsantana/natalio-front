import { describe, expect, it } from 'vitest'
import {
  clampVolume,
  DEFAULT_PLAYER_STATE,
  nextIndex,
  parsePlayerState,
  previousIndex,
  serializePlayerState,
  shuffleIndices,
} from './player-state'

describe('cambio de pista', () => {
  it('siguiente avanza y la tercera vuelve a la primera', () => {
    expect(nextIndex(0, 3)).toBe(1)
    expect(nextIndex(1, 3)).toBe(2)
    expect(nextIndex(2, 3)).toBe(0)
  })

  it('anterior retrocede y la primera va a la última', () => {
    expect(previousIndex(2, 3)).toBe(1)
    expect(previousIndex(0, 3)).toBe(2)
  })

  it('sin pistas devuelve 0', () => {
    expect(nextIndex(0, 0)).toBe(0)
    expect(previousIndex(0, 0)).toBe(0)
  })
})

describe('orden aleatorio', () => {
  it('contiene cada índice de la lista una sola vez', () => {
    const order = shuffleIndices(7, () => 0.3)
    expect([...order].sort((a, b) => a - b)).toEqual([0, 1, 2, 3, 4, 5, 6])
  })

  it('no empieza una vuelta nueva con la pista que acaba de sonar', () => {
    const order = shuffleIndices(7, () => 0, 0)
    expect(order[0]).not.toBe(0)
    expect([...order].sort((a, b) => a - b)).toEqual([0, 1, 2, 3, 4, 5, 6])
  })

  it('sin pistas devuelve una lista vacía', () => {
    expect(shuffleIndices(0)).toEqual([])
  })
})

describe('persistencia', () => {
  it('serializa y recupera el estado', () => {
    const state = { index: 2, playing: true, volume: 0.4 }
    expect(parsePlayerState(serializePlayerState(state), 3)).toEqual(state)
  })

  it('valores inválidos caen al default', () => {
    expect(parsePlayerState(null, 3)).toEqual(DEFAULT_PLAYER_STATE)
    expect(parsePlayerState('no-json', 3)).toEqual(DEFAULT_PLAYER_STATE)
    expect(parsePlayerState('{"index":7,"playing":"si","volume":9}', 3)).toEqual({
      index: 0,
      playing: false,
      volume: 1,
    })
  })

  it('clampVolume acota a [0, 1]', () => {
    expect(clampVolume(-1)).toBe(0)
    expect(clampVolume(2)).toBe(1)
    expect(clampVolume(Number.NaN)).toBe(DEFAULT_PLAYER_STATE.volume)
  })
})
