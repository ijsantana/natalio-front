'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { quizScoresKeys } from '@/hooks/quiz-scores/quiz-scores.keys'
import { submitQuizScore } from '@/lib/quiz-scores-api'
import type { SubmitQuizScoreBody } from '@/types/quiz-score.types'

export function useSubmitQuizScore() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (body: SubmitQuizScoreBody) => submitQuizScore(body),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: quizScoresKeys.max() })
    },
  })
}
