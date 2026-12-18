'use client'

import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { canAccessStage, FLOW_STAGE_PATHS } from '@/lib/flow/flow-stages'
import { useFlow } from '@/providers/flow-provider'

/** La trivia solo se puede abrir si ya se llegó a /espacio. */
export function TriviaGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const { reachedStage } = useFlow()
  const allowed = reachedStage !== null && canAccessStage(reachedStage, 'espacio')

  useEffect(() => {
    if (reachedStage !== null && !allowed) {
      router.replace(FLOW_STAGE_PATHS[reachedStage])
    }
  }, [reachedStage, allowed, router])

  return allowed ? <>{children}</> : null
}
