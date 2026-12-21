import {
  SURVEY_MAX_RATING,
  SURVEY_QUESTIONS,
  SURVEY_YES_NO_OPTIONS,
  SURVEY_YES_NO_QUESTION,
  type SurveyQuestionKey,
  type SurveyYesNo,
} from '@/constants/survey'
import type { SubmitSurveyBody } from '@/types/survey.types'

/** Respuestas elegidas hasta el momento (las preguntas sin responder no tienen clave). */
export type SurveyAnswers = Partial<Record<SurveyQuestionKey, number>> & {
  inLove?: SurveyYesNo
}

export type SurveyAnswerKey = SurveyQuestionKey | typeof SURVEY_YES_NO_QUESTION.key

const isValidRating = (value: number | undefined): value is number =>
  value !== undefined && Number.isInteger(value) && value >= 1 && value <= SURVEY_MAX_RATING

const isValidYesNo = (value: SurveyYesNo | undefined): value is SurveyYesNo =>
  value !== undefined && SURVEY_YES_NO_OPTIONS.includes(value)

/** Claves de las preguntas que todavía no tienen una respuesta válida. */
export const missingQuestions = (answers: SurveyAnswers): SurveyAnswerKey[] => {
  const missing: SurveyAnswerKey[] = SURVEY_QUESTIONS.filter(
    (q) => !isValidRating(answers[q.key]),
  ).map((q) => q.key)
  if (!isValidYesNo(answers.inLove)) {
    missing.push(SURVEY_YES_NO_QUESTION.key)
  }
  return missing
}

export const isSurveyComplete = (answers: SurveyAnswers): boolean =>
  missingQuestions(answers).length === 0

/** Cantidad de preguntas con una respuesta válida. */
export const answeredCount = (answers: SurveyAnswers): number =>
  SURVEY_QUESTIONS.length + 1 - missingQuestions(answers).length

/** Respuestas completas → body del worker; `null` si falta alguna. */
export function toSubmitSurveyBody(answers: SurveyAnswers): SubmitSurveyBody | null {
  const entries: [SurveyQuestionKey, number][] = []
  for (const { key } of SURVEY_QUESTIONS) {
    const value = answers[key]
    if (!isValidRating(value)) return null
    entries.push([key, value])
  }
  if (!isValidYesNo(answers.inLove)) return null
  return {
    ...(Object.fromEntries(entries) as Record<SurveyQuestionKey, number>),
    inLove: answers.inLove,
  }
}
