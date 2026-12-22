export interface PlayerState {
  /** Índice de la pista actual dentro de la lista original. */
  index: number
  /** Si el usuario quiere que suene (se reanuda con el primer gesto si el navegador lo bloquea). */
  playing: boolean
  /** Volumen entre 0 y 1. */
  volume: number
}

export const PLAYER_STORAGE_KEY = 'nat:music-player'

export const DEFAULT_PLAYER_STATE: PlayerState = { index: 0, playing: false, volume: 0.7 }

/** Siguiente pista; después de la última vuelve a la primera. */
export function nextIndex(index: number, count: number): number {
  return count <= 0 ? 0 : (index + 1) % count
}

/** Pista anterior; antes de la primera va a la última. */
export function previousIndex(index: number, count: number): number {
  return count <= 0 ? 0 : (index - 1 + count) % count
}

/**
 * Orden aleatorio de los índices de la lista (Fisher–Yates). La lista original no se modifica.
 * Si `avoidFirst` coincide con el primer índice, se intercambia con otro para no repetir
 * la pista que acaba de sonar al empezar una vuelta nueva.
 */
export function shuffleIndices(
  count: number,
  random: () => number = Math.random,
  avoidFirst?: number,
): number[] {
  const order = Array.from({ length: Math.max(0, count) }, (_, i) => i)
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[order[i], order[j]] = [order[j], order[i]]
  }
  if (avoidFirst !== undefined && order.length > 1 && order[0] === avoidFirst) {
    const swap = 1 + Math.floor(random() * (order.length - 1))
    ;[order[0], order[swap]] = [order[swap], order[0]]
  }
  return order
}

export function clampVolume(volume: number): number {
  return Number.isFinite(volume) ? Math.min(1, Math.max(0, volume)) : DEFAULT_PLAYER_STATE.volume
}

/** Lee el estado guardado; cualquier dato inválido cae al valor por defecto. */
export function parsePlayerState(raw: string | null | undefined, trackCount: number): PlayerState {
  if (!raw) {
    return DEFAULT_PLAYER_STATE
  }
  try {
    const data = JSON.parse(raw) as Partial<Record<keyof PlayerState, unknown>>
    const index =
      typeof data.index === 'number' &&
      Number.isInteger(data.index) &&
      data.index >= 0 &&
      data.index < trackCount
        ? data.index
        : DEFAULT_PLAYER_STATE.index
    return {
      index,
      playing: data.playing === true,
      volume:
        typeof data.volume === 'number' ? clampVolume(data.volume) : DEFAULT_PLAYER_STATE.volume,
    }
  } catch {
    return DEFAULT_PLAYER_STATE
  }
}

export function serializePlayerState(state: PlayerState): string {
  return JSON.stringify(state)
}
