'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import {
  TRIVIA_QUESTIONS,
  TRIVIA_SUCCESS_MESSAGE,
  TRIVIA_WRONG_MESSAGE,
  type TriviaOptionId,
} from '@/constants/trivia'
import { FLOW_STAGE_PATHS } from '@/lib/flow/flow-stages'
import { useRecordTriviaVisit } from '@/hooks/visits/use-record-trivia-visit'
import { evaluateAnswer } from '@/lib/trivia/trivia-progress'
import { cn } from '@/lib/utils'

export function TriviaScreen() {
  useRecordTriviaVisit()
  const router = useRouter()
  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState<TriviaOptionId | null>(null)
  const [showWrong, setShowWrong] = useState(false)
  const [completed, setCompleted] = useState(false)

  const question = TRIVIA_QUESTIONS[index]

  if (completed) {
    return (
      <main className="flex flex-1 items-center justify-center p-4 sm:p-6">
        <Card className="w-full max-w-md items-center gap-6 p-6 text-center">
          <p className="font-handwritten text-3xl font-semibold text-balance sm:text-4xl">
            {TRIVIA_SUCCESS_MESSAGE}
          </p>
          <Button type="button" onClick={() => router.push(FLOW_STAGE_PATHS.espacio)}>
            Continuar a tu web
          </Button>
        </Card>
      </main>
    )
  }

  if (!question) {
    return null
  }

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    if (selected === null) {
      return
    }

    const result = evaluateAnswer(TRIVIA_QUESTIONS, index, selected)
    setSelected(null)

    if (result.kind === 'completed') {
      setCompleted(true)
      return
    }
    setShowWrong(result.kind === 'restart')
    setIndex(result.index)
  }

  return (
    <main className="flex flex-1 items-center justify-center p-4 sm:p-6">
      <Card className="w-full max-w-md">
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <p className="text-muted-foreground text-sm" aria-live="polite">
            Pregunta {index + 1} de {TRIVIA_QUESTIONS.length}
          </p>

          {showWrong && (
            <p
              role="alert"
              className="bg-destructive/10 text-destructive font-handwritten rounded-md p-3 text-xl"
            >
              {TRIVIA_WRONG_MESSAGE}
            </p>
          )}

          <fieldset key={question.id} className="flex flex-col gap-3">
            <legend className="mb-3 text-xl font-semibold text-balance">{question.question}</legend>
            {question.options.map((option) => (
              <label
                key={option.id}
                className={cn(
                  'flex cursor-pointer items-center gap-3 rounded-lg border p-3 text-left transition-colors motion-reduce:transition-none',
                  'hover:bg-accent has-[:focus-visible]:ring-ring/50 has-[:focus-visible]:ring-[3px]',
                  selected === option.id && 'border-primary bg-accent',
                )}
              >
                <input
                  type="radio"
                  name={`question-${question.id}`}
                  value={option.id}
                  checked={selected === option.id}
                  onChange={() => {
                    setSelected(option.id)
                    setShowWrong(false)
                  }}
                  className="accent-primary size-4"
                />
                <span>{option.label}</span>
              </label>
            ))}
          </fieldset>

          <Button type="submit" disabled={selected === null}>
            Responder
          </Button>
        </form>
      </Card>
    </main>
  )
}
