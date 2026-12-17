'use client'

import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { FLOW_STAGE_PATHS } from '@/lib/flow/flow-stages'
import { useFlow } from '@/providers/flow-provider'

/** `/` lleva a la etapa alcanzada de la sesión. */
export default function RootRedirectPage() {
  const router = useRouter()
  const { reachedStage } = useFlow()

  useEffect(() => {
    if (reachedStage) {
      router.replace(FLOW_STAGE_PATHS[reachedStage])
    }
  }, [reachedStage, router])

  return null
}
