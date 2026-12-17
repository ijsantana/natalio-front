/** Clave de sessionStorage con la etapa más avanzada alcanzada del flujo. */
export const FLOW_STORAGE_KEY = 'nat:flow-stage'

/** Borra el avance: el próximo ingreso al flujo arranca de nuevo desde la primera pantalla. */
export function clearReachedStage(): void {
  globalThis.sessionStorage.removeItem(FLOW_STORAGE_KEY)
}
