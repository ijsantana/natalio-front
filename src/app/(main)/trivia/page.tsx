'use client'

import { StageGuard } from '@/components/flow/stage-guard'
import { TriviaScreen } from '@/components/screens/trivia-screen'

export default function TriviaPage() {
  return (
    <StageGuard stage="trivia">
      <TriviaScreen />
    </StageGuard>
  )
}
