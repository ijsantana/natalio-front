'use client'

import { useQuery } from '@tanstack/react-query'
import { useSession } from 'next-auth/react'
import { COMMON_QUERY_OPTIONS } from '@/constants/common'
import { candleScoresKeys } from '@/hooks/candle-scores/candle-scores.keys'
import { getMaxCandleScore } from '@/lib/candle-scores-api'

/** Puntaje máximo del usuario autenticado. */
export function useMaxCandleScore() {
  const { status } = useSession()

  return useQuery({
    queryKey: candleScoresKeys.max(),
    queryFn: () => getMaxCandleScore(),
    enabled: status === 'authenticated',
    ...COMMON_QUERY_OPTIONS,
  })
}
