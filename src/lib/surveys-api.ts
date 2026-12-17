import { fetchWorkerApi } from '@/lib/worker-fetch-with-auth'
import type { Survey, SubmitSurveyBody } from '@/types/survey.types'

export const SURVEYS_API_PATH = '/worker-api/v1/surveys'

export function submitSurvey(body: SubmitSurveyBody): Promise<Survey> {
  return fetchWorkerApi<Survey>(SURVEYS_API_PATH, { method: 'POST', body: JSON.stringify(body) })
}
