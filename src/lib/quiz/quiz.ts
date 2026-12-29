import {
  QUIZ_POINTS_PER_QUESTION,
  QUIZ_QUESTION_COUNT,
  type QuizDefinition,
  type QuizQuestion,
} from '@/constants/quiz'

/** Elige `count` preguntas al azar, sin repetir. Si hay menos, devuelve todas mezcladas. */
export function pickQuizQuestions(
  questions: readonly QuizQuestion[],
  count: number = QUIZ_QUESTION_COUNT,
  random: () => number = Math.random,
): QuizQuestion[] {
  const shuffled = questions.slice()
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j] as QuizQuestion, shuffled[i] as QuizQuestion]
  }
  return shuffled.slice(0, count)
}

type QuizConfig = Omit<QuizDefinition, 'id' | 'title' | 'description' | 'resultLabel'>

/** Arma las preguntas de un intento respetando las preguntas fijas de cada test. */
export function buildQuizAttempt(
  quiz: QuizConfig,
  random: () => number = Math.random,
): QuizQuestion[] {
  const count = quiz.questionCount ?? QUIZ_QUESTION_COUNT
  const [first, ...rest] = quiz.questions
  if (quiz.firstQuestionAlwaysLast && first) {
    return [...pickQuizQuestions(rest, count - 1, random), first]
  }
  const fixedCount = Math.min(quiz.fixedFirstCount ?? 0, count)
  return [
    ...quiz.questions.slice(0, fixedCount),
    ...pickQuizQuestions(quiz.questions.slice(fixedCount), count - fixedCount, random),
  ]
}

/**
 * Puntaje de una pregunta: (aciertos - errores) / total de correctas × 10, con mínimo 0.
 * Descontar los errores evita que marcar todas las opciones dé el máximo.
 */
export function scoreQuizAnswer(question: QuizQuestion, selectedIds: readonly string[]): number {
  const correct = new Set(question.correctOptionIds)
  if (correct.size === 0) return 0
  let balance = 0
  for (const id of new Set(selectedIds)) {
    balance += correct.has(id) ? 1 : -1
  }
  return (Math.max(0, balance) / correct.size) * QUIZ_POINTS_PER_QUESTION
}

/** Resultado total en porcentaje (0–100, un decimal). Puntos / (preguntas × 10) × 100. */
export function quizPercentage(scores: readonly number[]): number {
  if (scores.length === 0) return 0
  const total = scores.reduce((sum, score) => sum + score, 0)
  const percentage = (total / (scores.length * QUIZ_POINTS_PER_QUESTION)) * 100
  return Math.round(percentage * 10) / 10
}

/** Redondea a un decimal como máximo: 73,3% o 80%. */
export function formatQuizPercentage(percentage: number): string {
  return `${percentage.toLocaleString('es-AR', { maximumFractionDigits: 1 })}%`
}

export function toggleQuizOption(selectedIds: readonly string[], id: string): string[] {
  return selectedIds.includes(id)
    ? selectedIds.filter((current) => current !== id)
    : [...selectedIds, id]
}
