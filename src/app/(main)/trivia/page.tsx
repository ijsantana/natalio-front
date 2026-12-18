'use client'

import { TriviaGuard } from '@/components/flow/trivia-guard'
import { TriviaScreen } from '@/components/screens/trivia-screen'

export default function TriviaPage() {
  return (
    <TriviaGuard>
      <TriviaScreen />
    </TriviaGuard>
  )
}
