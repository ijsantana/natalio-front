import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { MEN_TEST, MEN_TEST_QUESTIONS } from '@/constants/men-test'
import { NACHO_TEST_QUESTIONS } from '@/constants/nacho-test'
import { NATALI_TEST_QUESTIONS } from '@/constants/natali-test'
import type { QuizQuestion } from '@/constants/quiz'
import {
  buildQuizAttempt,
  formatQuizPercentage,
  quizPercentage,
  pickQuizQuestions,
  scoreQuizAnswer,
  toggleQuizOption,
} from './quiz'

const makeQuestion = (correctOptionIds: string[], question = 'Pregunta'): QuizQuestion => ({
  question,
  options: ['a', 'b', 'c', 'd', 'e'].map((id) => ({ id, label: id })),
  correctOptionIds,
})

describe('pickQuizQuestions', () => {
  const bank = Array.from({ length: 25 }, (_, i) => makeQuestion(['a'], `P${i}`))

  it('elige 10 preguntas sin repetir y no altera el banco', () => {
    const picked = pickQuizQuestions(bank)
    expect(picked).toHaveLength(10)
    expect(new Set(picked).size).toBe(10)
    expect(bank[0]?.question).toBe('P0')
  })

  it('la selección depende del azar', () => {
    expect(pickQuizQuestions(bank, 10, () => 0)).not.toEqual(
      pickQuizQuestions(bank, 10, () => 0.99),
    )
  })

  it('si hay menos de 10 devuelve todas', () => {
    expect(pickQuizQuestions(bank.slice(0, 4))).toHaveLength(4)
  })

  it('con firstQuestionAlwaysLast pone la primera al final y 9 aleatorias antes', () => {
    for (const random of [() => 0, () => 0.5, () => 0.99]) {
      const picked = buildQuizAttempt({ questions: bank, firstQuestionAlwaysLast: true }, random)
      expect(picked).toHaveLength(10)
      expect(new Set(picked).size).toBe(10)
      expect(picked[9]).toBe(bank[0])
    }
    expect(buildQuizAttempt({ questions: [], firstQuestionAlwaysLast: true })).toEqual([])
    expect(buildQuizAttempt({ questions: bank }, () => 0)).toEqual(
      pickQuizQuestions(bank, 10, () => 0),
    )
  })
})

describe('Test de pibardo', () => {
  const questions = Array.from({ length: 30 }, (_, i) => makeQuestion(['a'], `P${i}`))
  const quiz = { ...MEN_TEST, questions }

  it('elige 15 preguntas al azar, sin preferencias', () => {
    for (const random of [() => 0, () => 0.5, () => 0.99]) {
      const picked = buildQuizAttempt(quiz, random)
      expect(picked).toHaveLength(15)
      expect(new Set(picked).size).toBe(15)
      expect(picked).toEqual(pickQuizQuestions(questions, 15, random))
    }
    expect(buildQuizAttempt(quiz, () => 0)).not.toEqual(buildQuizAttempt(quiz, () => 0.99))
  })

  it('calcula el porcentaje sobre 150 puntos', () => {
    expect(quizPercentage(Array(15).fill(10))).toBe(100)
    expect(quizPercentage([...Array(12).fill(10), 0, 0, 0])).toBe(80)
    expect(quizPercentage([10, ...Array(14).fill(0)])).toBe(6.7)
  })
})

describe('scoreQuizAnswer', () => {
  it('da 10 con todas las correctas y proporcional con algunas', () => {
    expect(scoreQuizAnswer(makeQuestion(['a', 'b']), ['a', 'b'])).toBe(10)
    expect(scoreQuizAnswer(makeQuestion(['a', 'b']), ['a'])).toBe(5)
    expect(scoreQuizAnswer(makeQuestion(['a', 'b', 'c']), ['c'])).toBeCloseTo(10 / 3)
  })

  it('descuenta las incorrectas sin bajar de 0', () => {
    expect(scoreQuizAnswer(makeQuestion(['a', 'b']), ['a', 'b', 'c'])).toBe(5)
    expect(scoreQuizAnswer(makeQuestion(['a', 'b']), ['a', 'b', 'c', 'd', 'e'])).toBe(0)
    expect(scoreQuizAnswer(makeQuestion(['a']), ['b'])).toBe(0)
    expect(scoreQuizAnswer(makeQuestion(['a']), [])).toBe(0)
  })

  it('ignora selecciones duplicadas y preguntas sin correctas', () => {
    expect(scoreQuizAnswer(makeQuestion(['a', 'b']), ['a', 'a'])).toBe(5)
    expect(scoreQuizAnswer(makeQuestion([]), ['a'])).toBe(0)
  })
})

describe('resultado', () => {
  it('va de 0% a 100%', () => {
    expect(quizPercentage(Array(10).fill(10))).toBe(100)
    expect(quizPercentage(Array(10).fill(0))).toBe(0)
    expect(quizPercentage([10, 5, ...Array(8).fill(0)])).toBe(15)
    expect(quizPercentage([])).toBe(0)
    expect(quizPercentage(Array(10).fill(10 / 3))).toBe(33.3)
  })

  it('formatea con un decimal como máximo', () => {
    expect(formatQuizPercentage(80)).toBe('80%')
    expect(formatQuizPercentage(100 / 3)).toBe('33,3%')
  })

  it('marca y desmarca opciones', () => {
    expect(toggleQuizOption(['a'], 'b')).toEqual(['a', 'b'])
    expect(toggleQuizOption(['a', 'b'], 'a')).toEqual(['b'])
  })
})

describe('bancos de preguntas', () => {
  it('cada pregunta tiene opciones únicas, correctas válidas e imagen existente', () => {
    for (const { question, image, options, correctOptionIds } of [
      ...MEN_TEST_QUESTIONS,
      ...NATALI_TEST_QUESTIONS,
      ...NACHO_TEST_QUESTIONS,
    ]) {
      const ids = new Set(options.map((option) => option.id))
      expect(ids.size, question).toBe(options.length)
      expect(correctOptionIds.length, question).toBeGreaterThan(0)
      for (const id of correctOptionIds) expect(ids.has(id), `${question}: ${id}`).toBe(true)
      if (image?.startsWith('/')) {
        expect(existsSync(join(process.cwd(), 'public', image)), image).toBe(true)
      }
    }
  })
})
