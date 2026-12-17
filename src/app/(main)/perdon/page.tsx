'use client'

import { StageGuard } from '@/components/flow/stage-guard'
import { ForgiveScreen } from '@/components/screens/forgive-screen'

export default function PerdonPage() {
  return (
    <StageGuard stage="perdon">
      <ForgiveScreen />
    </StageGuard>
  )
}
