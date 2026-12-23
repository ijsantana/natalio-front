import { fetchWorkerApi } from '@/lib/worker-fetch-with-auth'
import type { CandleScore, CandleScoreMax, SubmitCandleScoreBody } from '@/types/candle-score.types'

export const CANDLE_SCORES_API_PATH = '/worker-api/v1/candle-scores'

export function submitCandleScore(body: SubmitCandleScoreBody): Promise<CandleScore> {
  return fetchWorkerApi<CandleScore>(CANDLE_SCORES_API_PATH, {
    method: 'POST',
    body: JSON.stringify(body),
  })
}

export function getMaxCandleScore(): Promise<CandleScoreMax> {
  return fetchWorkerApi<CandleScoreMax>(`${CANDLE_SCORES_API_PATH}/max`)
}
