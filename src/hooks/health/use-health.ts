'use client'

import { useQuery } from '@tanstack/react-query'
import { COMMON_QUERY_OPTIONS } from '@/constants/common'
import { healthKeys } from '@/hooks/health/health.keys'
import { fetchApi } from '@/lib/api/fetchApi'
import type { HealthResponse } from '@/types/health.types'

/** Verifica el proxy `/worker-api` → nat-worker (endpoint público, sin token). */
export function useHealth() {
  return useQuery({
    queryKey: healthKeys.status(),
    queryFn: () => fetchApi<HealthResponse>('/worker-api/v1/health'),
    ...COMMON_QUERY_OPTIONS,
  })
}
