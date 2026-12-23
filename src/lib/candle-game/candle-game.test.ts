import { describe, expect, it } from 'vitest'
import {
  CANDLE_COUNT,
  LIT_DURATION_MS,
  POINTS_PER_CANDLE,
  RELIGHT_DELAY_MS,
  ROUND_DURATION_MS,
  remainingMs,
  snuffCandle,
  startCandleGame,
  tickCandleGame,
} from './candle-game'

describe('candle-game', () => {
  it('arranca con 6 velas encendidas y puntaje 0', () => {
    const game = startCandleGame(0)
    expect(game.candles).toHaveLength(CANDLE_COUNT)
    expect(game.candles.every((candle) => candle.phase === 'lit')).toBe(true)
    expect(game.score).toBe(0)
    expect(game.finished).toBe(false)
  })

  it('apaga sola una vela a los 3 s sin sumar puntos', () => {
    const started = startCandleGame(0)
    const after = tickCandleGame(started, LIT_DURATION_MS)
    expect(after.candles.every((candle) => candle.phase === 'out')).toBe(true)
    expect(after.score).toBe(0)
    expect(after.finished).toBe(false)
  })

  it('al clickear una vela encendida la apaga y suma 10', () => {
    const started = startCandleGame(0)
    const snuffed = snuffCandle(started, 0, 100)
    expect(snuffed.candles[0]?.phase).toBe('out')
    expect(snuffed.score).toBe(POINTS_PER_CANDLE)
    expect(snuffed.candles.slice(1).every((candle) => candle.phase === 'lit')).toBe(true)
  })

  it('clickear una vela ya apagada no suma puntos', () => {
    const snuffed = snuffCandle(startCandleGame(0), 0, 0)
    const again = snuffCandle(snuffed, 0, 10)
    expect(again.score).toBe(POINTS_PER_CANDLE)
    expect(again.candles[0]?.phase).toBe('out')
  })

  it('una vela apagada vuelve a encenderse a los 3 s', () => {
    const snuffed = snuffCandle(startCandleGame(0), 0, 0)
    const before = tickCandleGame(snuffed, RELIGHT_DELAY_MS - 1)
    expect(before.candles[0]?.phase).toBe('out')
    const after = tickCandleGame(snuffed, RELIGHT_DELAY_MS)
    expect(after.candles[0]?.phase).toBe('lit')
    expect(after.candles[0]?.switchesAt).toBe(RELIGHT_DELAY_MS + LIT_DURATION_MS)
  })

  it('la partida termina a los 30 s y no acepta más puntos', () => {
    const started = startCandleGame(0)
    const ended = tickCandleGame(started, ROUND_DURATION_MS)
    expect(ended.finished).toBe(true)
    expect(remainingMs(ended, ROUND_DURATION_MS)).toBe(0)
    const snuffed = snuffCandle(ended, 0, ROUND_DURATION_MS)
    expect(snuffed.score).toBe(0)
    expect(snuffed.finished).toBe(true)
  })
})
