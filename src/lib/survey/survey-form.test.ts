import { describe, expect, it } from 'vitest'
import { SURVEY_QUESTIONS } from '@/constants/survey'
import { isSurveyComplete, missingQuestions, toSubmitSurveyBody } from './survey-form'

const full = Object.fromEntries(SURVEY_QUESTIONS.map((q, i) => [q.key, (i % 5) + 1]))

describe('survey-form', () => {
  it('tiene las 9 preguntas con claves únicas', () => {
    expect(SURVEY_QUESTIONS).toHaveLength(9)
    expect(new Set(SURVEY_QUESTIONS.map((q) => q.key)).size).toBe(9)
  })

  it('sin respuestas faltan todas', () => {
    expect(missingQuestions({})).toHaveLength(9)
    expect(isSurveyComplete({})).toBe(false)
    expect(toSubmitSurveyBody({})).toBeNull()
  })

  it('detecta las preguntas sin responder', () => {
    expect(missingQuestions({ ...full, trust: undefined })).toEqual(['trust'])
  })

  it('rechaza valores fuera de 1..5 o no enteros', () => {
    expect(isSurveyComplete({ ...full, loveLeft: 0 })).toBe(false)
    expect(isSurveyComplete({ ...full, loveLeft: 6 })).toBe(false)
    expect(isSurveyComplete({ ...full, loveLeft: 2.5 })).toBe(false)
  })

  it('con todas respondidas arma el body', () => {
    expect(isSurveyComplete(full)).toBe(true)
    expect(toSubmitSurveyBody(full)).toEqual(full)
  })
})
