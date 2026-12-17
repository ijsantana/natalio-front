'use client'

import { StageGuard } from '@/components/flow/stage-guard'
import { SpaceScreen } from '@/components/screens/space-screen'

export default function EspacioPage() {
  return (
    <StageGuard stage="espacio">
      <SpaceScreen />
    </StageGuard>
  )
}
