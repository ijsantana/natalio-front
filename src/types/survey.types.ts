import type { SurveyQuestionKey } from '@/constants/survey'

/** Body de `POST /surveys` (todas las calificaciones 1..5). */
export type SubmitSurveyBody = Record<SurveyQuestionKey, number>

/** Respuesta del worker: el body más el `id` de la fila creada. */
export type Survey = SubmitSurveyBody & { id: number }
