import { describe, expect, it } from 'vitest'
import { TRIVIA_QUESTIONS } from '@/constants/trivia'
import { evaluateAnswer } from './trivia-progress'

/** Respuestas correctas en el orden actual (la ex pregunta 5, la de los regalos, va primera). */
const ANNEX_A_CORRECT = ['b', 'd', 'c', 'd', 'a', 'b', 'a', 'b', 'd', 'd', 'd']

describe('constants/trivia', () => {
  it('tiene 11 preguntas con 4 opciones a-d y las correctas del anexo', () => {
    expect(TRIVIA_QUESTIONS).toHaveLength(11)
    expect(TRIVIA_QUESTIONS.map((q) => q.correctOptionId)).toEqual(ANNEX_A_CORRECT)
    for (const q of TRIVIA_QUESTIONS) {
      expect(q.options.map((o) => o.id)).toEqual(['a', 'b', 'c', 'd'])
    }
    expect(TRIVIA_QUESTIONS.map((q) => q.id)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11])
  })

  it('la correcta de la pregunta 4 es "Ninguno"', () => {
    const q4 = TRIVIA_QUESTIONS[3]
    expect(q4?.options.find((o) => o.id === q4.correctOptionId)?.label).toBe('Ninguno')
  })
})

describe('evaluateAnswer', () => {
  it('acierto avanza a la siguiente pregunta', () => {
    expect(evaluateAnswer(TRIVIA_QUESTIONS, 0, 'b')).toEqual({ kind: 'next', index: 1 })
  })

  it('error reinicia en la pregunta 1, desde cualquier pregunta', () => {
    expect(evaluateAnswer(TRIVIA_QUESTIONS, 0, 'a')).toEqual({ kind: 'restart', index: 0 })
    expect(evaluateAnswer(TRIVIA_QUESTIONS, 7, 'a')).toEqual({ kind: 'restart', index: 0 })
    expect(evaluateAnswer(TRIVIA_QUESTIONS, 10, 'a')).toEqual({ kind: 'restart', index: 0 })
  })

  it('acertar la última completa la trivia', () => {
    expect(evaluateAnswer(TRIVIA_QUESTIONS, 10, 'd')).toEqual({ kind: 'completed' })
  })

  it('recorrer todas las correctas llega a completed', () => {
    let index = 0
    for (const correct of ANNEX_A_CORRECT) {
      const result = evaluateAnswer(TRIVIA_QUESTIONS, index, correct as 'a' | 'b' | 'c' | 'd')
      if (result.kind === 'next') {
        index = result.index
      } else {
        expect(result.kind).toBe('completed')
      }
    }
  })
})
