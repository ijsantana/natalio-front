import type { QuizId } from '@/constants/quiz'

/** Body de `POST /quiz-scores`. */
export type SubmitQuizScoreBody = {
  quiz: QuizId
  score: number
}

/** Respuesta del worker al guardar un puntaje. */
export type QuizScore = {
  id: number
  userId: number | null
  quiz: QuizId
  score: number
  createdAt: string
}

/** Respuesta de `GET /quiz-scores/max`: máximo por test, null si no hay intentos. */
export type QuizScoreMax = Record<QuizId, number | null>
