import { SURVEY_MAX_RATING, SURVEY_QUESTIONS, type SurveyQuestionKey } from '@/constants/survey'
import type { SubmitSurveyBody } from '@/types/survey.types'

/** Calificaciones elegidas hasta el momento (las preguntas sin responder no tienen clave). */
export type SurveyAnswers = Partial<Record<SurveyQuestionKey, number>>

const isValidRating = (value: number | undefined): value is number =>
  value !== undefined && Number.isInteger(value) && value >= 1 && value <= SURVEY_MAX_RATING

/** Claves de las preguntas que todavía no tienen una calificación válida (1..5). */
export const missingQuestions = (answers: SurveyAnswers): SurveyQuestionKey[] =>
  SURVEY_QUESTIONS.filter((q) => !isValidRating(answers[q.key])).map((q) => q.key)

export const isSurveyComplete = (answers: SurveyAnswers): boolean =>
  missingQuestions(answers).length === 0

/** Respuestas completas → body del worker; `null` si falta alguna. */
export function toSubmitSurveyBody(answers: SurveyAnswers): SubmitSurveyBody | null {
  const entries: [SurveyQuestionKey, number][] = []
  for (const { key } of SURVEY_QUESTIONS) {
    const value = answers[key]
    if (!isValidRating(value)) return null
    entries.push([key, value])
  }
  return Object.fromEntries(entries) as SubmitSurveyBody
}
