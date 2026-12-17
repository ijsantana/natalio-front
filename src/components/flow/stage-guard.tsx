'use client'

import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { canAccessStage, FLOW_STAGE_PATHS, type FlowStage } from '@/lib/flow/flow-stages'
import { useFlow } from '@/providers/flow-provider'

/** Impide renderizar una etapa sin haber completado la anterior (redirige a la alcanzada). */
export function StageGuard({ stage, children }: { stage: FlowStage; children: React.ReactNode }) {
  const router = useRouter()
  const { reachedStage } = useFlow()
  const allowed = reachedStage !== null && canAccessStage(reachedStage, stage)

  useEffect(() => {
    if (reachedStage !== null && !allowed) {
      router.replace(FLOW_STAGE_PATHS[reachedStage])
    }
  }, [reachedStage, allowed, router])

  return allowed ? <>{children}</> : null
}
