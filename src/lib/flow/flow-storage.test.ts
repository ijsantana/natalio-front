import { afterEach, describe, expect, it, vi } from 'vitest'
import { clearReachedStage, FLOW_STORAGE_KEY } from './flow-storage'
import { FIRST_STAGE, parseStoredStage } from './flow-stages'

function stubSessionStorage(initial: Record<string, string>) {
  const store = new Map(Object.entries(initial))
  vi.stubGlobal('sessionStorage', {
    getItem: (key: string) => store.get(key) ?? null,
    removeItem: (key: string) => void store.delete(key),
  })
  return store
}

afterEach(() => vi.unstubAllGlobals())

describe('clearReachedStage', () => {
  it('borra el avance guardado y el flujo vuelve a la primera etapa', () => {
    const store = stubSessionStorage({ [FLOW_STORAGE_KEY]: 'espacio' })
    clearReachedStage()
    expect(store.has(FLOW_STORAGE_KEY)).toBe(false)
    expect(parseStoredStage(globalThis.sessionStorage.getItem(FLOW_STORAGE_KEY))).toBe(FIRST_STAGE)
  })

  it('no falla si no había avance guardado', () => {
    stubSessionStorage({})
    expect(() => clearReachedStage()).not.toThrow()
  })
})
