export const CANDLE_COUNT = 6
export const LIT_DURATION_MS = 2_500
export const RELIGHT_DELAY_MS = 2_000
export const ROUND_DURATION_MS = 30_000
export const POINTS_PER_CANDLE = 10

export type CandlePhase = 'lit' | 'out'

export type CandleState = {
  phase: CandlePhase
  /** Instante (ms) en que esta fase termina y la vela cambia de estado. */
  switchesAt: number
}

export type CandleGameState = {
  startedAt: number
  score: number
  candles: CandleState[]
  finished: boolean
}

/** Arranca una partida: las 6 velas encendidas durante como máximo 3 s. */
export function startCandleGame(now: number): CandleGameState {
  return {
    startedAt: now,
    score: 0,
    finished: false,
    candles: Array.from({ length: CANDLE_COUNT }, () => ({
      phase: 'lit' as const,
      switchesAt: now + LIT_DURATION_MS,
    })),
  }
}

/** Avanza una vela si ya venció su fase, usando el instante programado (no `now`). */
function advanceCandle(candle: CandleState, now: number): CandleState {
  let current = candle
  while (now >= current.switchesAt) {
    if (current.phase === 'lit') {
      current = { phase: 'out', switchesAt: current.switchesAt + RELIGHT_DELAY_MS }
    } else {
      current = { phase: 'lit', switchesAt: current.switchesAt + LIT_DURATION_MS }
    }
  }
  return current
}

/** Aplica apagados por tiempo y relights. No suma puntos. Termina la ronda a los 30 s. */
export function tickCandleGame(state: CandleGameState, now: number): CandleGameState {
  if (state.finished) return state
  const candles = state.candles.map((candle) => advanceCandle(candle, now))
  if (now - state.startedAt >= ROUND_DURATION_MS) {
    return { ...state, candles, finished: true }
  }
  return { ...state, candles }
}

/**
 * Apaga una vela encendida y suma 10. Una vela ya apagada, un índice inválido
 * o una partida terminada no cambian el puntaje.
 */
export function snuffCandle(state: CandleGameState, index: number, now: number): CandleGameState {
  const ticked = tickCandleGame(state, now)
  if (ticked.finished) return ticked
  const candle = ticked.candles[index]
  if (!candle || candle.phase !== 'lit') return ticked
  const candles = ticked.candles.slice()
  candles[index] = { phase: 'out', switchesAt: now + RELIGHT_DELAY_MS }
  return { ...ticked, candles, score: ticked.score + POINTS_PER_CANDLE }
}

/** Milisegundos que faltan para el fin de la ronda. */
export function remainingMs(state: CandleGameState, now: number): number {
  return Math.max(0, ROUND_DURATION_MS - (now - state.startedAt))
}
