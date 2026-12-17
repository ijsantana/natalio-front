'use client'

import { StageGuard } from '@/components/flow/stage-guard'
import { HomeScreen } from '@/components/screens/home-screen'

export default function InicioPage() {
  return (
    <StageGuard stage="inicio">
      <HomeScreen />
    </StageGuard>
  )
}
