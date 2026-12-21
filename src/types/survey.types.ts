import type { SurveyQuestionKey, SurveyYesNo } from '@/constants/survey'

/** Body de `POST /surveys` (las calificaciones 1..5 y la respuesta final Si/No). */
export type SubmitSurveyBody = Record<SurveyQuestionKey, number> & {
  inLove: SurveyYesNo
}

/** Respuesta del worker: el body más el `id` de la fila creada. */
export type Survey = Omit<SubmitSurveyBody, 'inLove'> & {
  id: number
  /** Null en encuestas guardadas antes de agregar la pregunta. */
  inLove: SurveyYesNo | null
}
