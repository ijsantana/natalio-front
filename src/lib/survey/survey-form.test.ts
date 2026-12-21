import { describe, expect, it } from 'vitest'
import { SURVEY_QUESTIONS, SURVEY_YES_NO_QUESTION } from '@/constants/survey'
import {
  answeredCount,
  isSurveyComplete,
  missingQuestions,
  toSubmitSurveyBody,
} from './survey-form'

const ratings = Object.fromEntries(SURVEY_QUESTIONS.map((q, i) => [q.key, (i % 5) + 1]))
const full = { ...ratings, inLove: 'Si' as const }

describe('survey-form', () => {
  it('tiene las 9 preguntas con claves únicas', () => {
    expect(SURVEY_QUESTIONS).toHaveLength(9)
    expect(new Set(SURVEY_QUESTIONS.map((q) => q.key)).size).toBe(9)
  })

  it('la última pregunta es "Estás enamorada de mi?"', () => {
    expect(SURVEY_YES_NO_QUESTION.label).toBe('Estás enamorada de mi?')
  })

  it('sin respuestas faltan todas', () => {
    expect(missingQuestions({})).toHaveLength(10)
    expect(isSurveyComplete({})).toBe(false)
    expect(toSubmitSurveyBody({})).toBeNull()
    expect(answeredCount({})).toBe(0)
  })

  it('detecta las preguntas sin responder', () => {
    expect(missingQuestions({ ...full, trust: undefined })).toEqual(['trust'])
  })

  it('exige la respuesta Si/No', () => {
    expect(missingQuestions(ratings)).toEqual(['inLove'])
    expect(isSurveyComplete(ratings)).toBe(false)
    expect(toSubmitSurveyBody(ratings)).toBeNull()
    expect(answeredCount(ratings)).toBe(9)
  })

  it('rechaza valores fuera de 1..5 o no enteros', () => {
    expect(isSurveyComplete({ ...full, loveLeft: 0 })).toBe(false)
    expect(isSurveyComplete({ ...full, loveLeft: 6 })).toBe(false)
    expect(isSurveyComplete({ ...full, loveLeft: 2.5 })).toBe(false)
  })

  it('con todas respondidas arma el body con Si o No', () => {
    expect(isSurveyComplete(full)).toBe(true)
    expect(toSubmitSurveyBody(full)).toEqual(full)
    expect(toSubmitSurveyBody({ ...ratings, inLove: 'No' })?.inLove).toBe('No')
    expect(answeredCount(full)).toBe(10)
  })
})
