'use client'

import { useMutation } from '@tanstack/react-query'
import { submitSurvey } from '@/lib/surveys-api'
import type { SubmitSurveyBody } from '@/types/survey.types'

export function useSubmitSurvey() {
  return useMutation({ mutationFn: (body: SubmitSurveyBody) => submitSurvey(body) })
}
