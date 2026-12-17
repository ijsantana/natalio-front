/** Etapas del flujo lineal, en orden. */
export const FLOW_STAGES = ['inicio', 'trivia', 'perdon', 'espacio'] as const

export type FlowStage = (typeof FLOW_STAGES)[number]

export const FLOW_STAGE_PATHS: Record<FlowStage, string> = {
  inicio: '/inicio',
  trivia: '/trivia',
  perdon: '/perdon',
  espacio: '/espacio',
}

export const FIRST_STAGE: FlowStage = FLOW_STAGES[0]

export function isFlowStage(value: unknown): value is FlowStage {
  return typeof value === 'string' && (FLOW_STAGES as readonly string[]).includes(value)
}

/** Etapa alcanzada guardada en sessionStorage; cualquier valor inválido vuelve al inicio. */
export function parseStoredStage(raw: string | null | undefined): FlowStage {
  return isFlowStage(raw) ? raw : FIRST_STAGE
}

function stageIndex(stage: FlowStage): number {
  return FLOW_STAGES.indexOf(stage)
}

/** Etapa siguiente, o `null` si es la última. */
export function nextStage(stage: FlowStage): FlowStage | null {
  return FLOW_STAGES[stageIndex(stage) + 1] ?? null
}

/** Se puede entrar a `target` si ya se alcanzó (se completó la anterior). */
export function canAccessStage(reached: FlowStage, target: FlowStage): boolean {
  return stageIndex(target) <= stageIndex(reached)
}

/**
 * Etapa alcanzada tras completar `completed`: desbloquea la siguiente,
 * sin retroceder si ya se había llegado más lejos.
 */
export function reachedAfterCompleting(reached: FlowStage, completed: FlowStage): FlowStage {
  const next = nextStage(completed) ?? completed
  return stageIndex(next) > stageIndex(reached) ? next : reached
}
