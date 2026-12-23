'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { candleScoresKeys } from '@/hooks/candle-scores/candle-scores.keys'
import { submitCandleScore } from '@/lib/candle-scores-api'
import type { SubmitCandleScoreBody } from '@/types/candle-score.types'

export function useSubmitCandleScore() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (body: SubmitCandleScoreBody) => submitCandleScore(body),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: candleScoresKeys.max() })
    },
  })
}
