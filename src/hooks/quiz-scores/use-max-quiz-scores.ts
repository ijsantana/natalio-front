'use client'

import { useQuery } from '@tanstack/react-query'
import { useSession } from 'next-auth/react'
import { COMMON_QUERY_OPTIONS } from '@/constants/common'
import { quizScoresKeys } from '@/hooks/quiz-scores/quiz-scores.keys'
import { getMaxQuizScores } from '@/lib/quiz-scores-api'

/** Puntaje máximo del usuario autenticado en cada test. */
export function useMaxQuizScores() {
  const { status } = useSession()

  return useQuery({
    queryKey: quizScoresKeys.max(),
    queryFn: () => getMaxQuizScores(),
    enabled: status === 'authenticated',
    ...COMMON_QUERY_OPTIONS,
  })
}
