'use client'

import { useRouter } from 'next/navigation'
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
  type Dispatch,
} from 'react'
import {
  FLOW_STAGE_PATHS,
  parseStoredStage,
  reachedAfterCompleting,
  type FlowStage,
} from '@/lib/flow/flow-stages'
import { FLOW_STORAGE_KEY } from '@/lib/flow/flow-storage'

const listeners = new Set<() => void>()

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

function readReachedStage(): FlowStage {
  return parseStoredStage(globalThis.sessionStorage.getItem(FLOW_STORAGE_KEY))
}

function writeReachedStage(stage: FlowStage) {
  globalThis.sessionStorage.setItem(FLOW_STORAGE_KEY, stage)
  listeners.forEach((listener) => listener())
}

interface FlowContextValue {
  /** Etapa más avanzada desbloqueada; `null` hasta hidratar en el cliente. */
  reachedStage: FlowStage | null
  /** Marca la etapa como completada, desbloquea la siguiente y navega a ella. */
  completeStage: Dispatch<FlowStage>
}

const FlowContext = createContext<FlowContextValue | null>(null)

/** Etapa alcanzada persistida en sessionStorage: recargar mantiene el avance de la sesión;
 * al iniciar o cerrar sesión se borra (ver `clearReachedStage`) y se arranca de nuevo. */
export function FlowProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const reachedStage = useSyncExternalStore<FlowStage | null>(
    subscribe,
    readReachedStage,
    () => null,
  )

  const completeStage = useCallback(
    (stage: FlowStage) => {
      const next = reachedAfterCompleting(readReachedStage(), stage)
      writeReachedStage(next)
      router.push(FLOW_STAGE_PATHS[next])
    },
    [router],
  )

  const value = useMemo(() => ({ reachedStage, completeStage }), [reachedStage, completeStage])

  return <FlowContext.Provider value={value}>{children}</FlowContext.Provider>
}

export function useFlow(): FlowContextValue {
  const context = useContext(FlowContext)
  if (!context) {
    throw new Error('useFlow debe usarse dentro de FlowProvider')
  }
  return context
}
