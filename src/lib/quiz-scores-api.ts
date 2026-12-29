import { fetchWorkerApi } from '@/lib/worker-fetch-with-auth'
import type { QuizScore, QuizScoreMax, SubmitQuizScoreBody } from '@/types/quiz-score.types'

export const QUIZ_SCORES_API_PATH = '/worker-api/v1/quiz-scores'

export function submitQuizScore(body: SubmitQuizScoreBody): Promise<QuizScore> {
  return fetchWorkerApi<QuizScore>(QUIZ_SCORES_API_PATH, {
    method: 'POST',
    body: JSON.stringify(body),
  })
}

export function getMaxQuizScores(): Promise<QuizScoreMax> {
  return fetchWorkerApi<QuizScoreMax>(`${QUIZ_SCORES_API_PATH}/max`)
}
