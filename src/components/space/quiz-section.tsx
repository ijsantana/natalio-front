'use client'

import { useRef, useState } from 'react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  QUIZ_BUTTON_LABEL,
  QUIZ_CLOSE_LABEL,
  QUIZ_FINISH_LABEL,
  QUIZ_HINT,
  QUIZ_MAX_SCORE_LABEL,
  QUIZ_NEXT_LABEL,
  QUIZ_RETRY_LABEL,
  QUIZ_SAVE_ERROR_LABEL,
  type QuizDefinition,
  type QuizQuestion,
} from '@/constants/quiz'
import { useMaxQuizScores } from '@/hooks/quiz-scores/use-max-quiz-scores'
import { useSubmitQuizScore } from '@/hooks/quiz-scores/use-submit-quiz-score'
import { extractErrorMessage } from '@/lib/api/fetchApi'
import {
  formatQuizPercentage,
  quizPercentage,
  buildQuizAttempt,
  scoreQuizAnswer,
  toggleQuizOption,
} from '@/lib/quiz/quiz'
import { cn } from '@/lib/utils'

/** Sección de /espacio con un test. El modal revela y guarda el puntaje solo al final. */
export function QuizSection({ quiz }: { quiz: QuizDefinition }) {
  const maxScores = useMaxQuizScores()
  const submit = useSubmitQuizScore()
  const maxScore = maxScores.data?.[quiz.id] ?? 0
  const [open, setOpen] = useState(false)
  const [questions, setQuestions] = useState<QuizQuestion[]>([])
  const [scores, setScores] = useState<number[]>([])
  const [selected, setSelected] = useState<string[]>([])
  const bodyRef = useRef<HTMLDivElement>(null)

  const index = scores.length
  const question = questions[index]
  const finished = questions.length > 0 && index >= questions.length
  const isLast = index === questions.length - 1

  const start = () => {
    submit.reset()
    setQuestions(buildQuizAttempt(quiz))
    setScores([])
    setSelected([])
    setOpen(true)
  }

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    if (!question || selected.length === 0) return
    const nextScores = [...scores, scoreQuizAnswer(question, selected)]
    setScores(nextScores)
    if (isLast) submit.mutate({ quiz: quiz.id, score: quizPercentage(nextScores) })
    setSelected([])
    bodyRef.current?.scrollTo({ top: 0 })
  }

  return (
    <section
      data-slot="quiz"
      data-quiz={quiz.id}
      aria-label={quiz.title}
      className="flex flex-col items-center gap-4"
    >
      <h2 className="font-handwritten text-center text-3xl text-balance sm:text-4xl">
        {quiz.title}
      </h2>
      <p className="font-handwritten flex-1 text-center text-2xl text-balance">
        {quiz.description}
      </p>
      <Button
        type="button"
        variant="secondary"
        disabled={quiz.questions.length === 0}
        onClick={start}
      >
        {QUIZ_BUTTON_LABEL}
      </Button>
      <p data-slot="quiz-max-score" className="text-muted-foreground text-center text-sm">
        {QUIZ_MAX_SCORE_LABEL}: {formatQuizPercentage(maxScore)}
      </p>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          aria-describedby={undefined}
          data-slot="quiz-dialog"
          className="flex max-h-[92dvh] flex-col gap-0 overflow-hidden p-0 sm:max-w-lg"
          // Evita perder el progreso por un toque fuera del modal.
          onInteractOutside={(event) => {
            if (!finished) event.preventDefault()
          }}
        >
          <DialogHeader className="border-b px-4 py-3">
            <DialogTitle>{quiz.title}</DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col">
            <div ref={bodyRef} className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-4">
              {finished && (
                <div role="status" className="flex flex-col items-center gap-2 py-8 text-center">
                  <p className="text-muted-foreground">{quiz.resultLabel}</p>
                  <p data-slot="quiz-result" className="font-handwritten text-6xl font-semibold">
                    {formatQuizPercentage(quizPercentage(scores))}
                  </p>
                  {submit.isError && (
                    <p className="text-destructive text-sm">
                      {QUIZ_SAVE_ERROR_LABEL}: {extractErrorMessage(submit.error)}
                    </p>
                  )}
                </div>
              )}

              {question && (
                <div key={index} className="flex flex-col gap-4">
                  <p className="text-muted-foreground text-sm" aria-live="polite">
                    Pregunta {index + 1} de {questions.length}
                  </p>
                  <fieldset className="flex min-w-0 flex-col gap-3">
                    <legend className="mb-3 text-xl font-semibold text-balance">
                      {question.question}
                    </legend>
                    {question.image && (
                      // eslint-disable-next-line @next/next/no-img-element -- assets de /public o URL externa
                      <img
                        src={question.image}
                        alt=""
                        className="mx-auto max-h-48 w-auto max-w-full rounded-md object-contain sm:max-h-64"
                      />
                    )}
                    <p className="text-muted-foreground text-sm">{QUIZ_HINT}</p>
                    {question.options.map((option) => {
                      const checked = selected.includes(option.id)
                      return (
                        <label
                          key={option.id}
                          className={cn(
                            'flex cursor-pointer items-center gap-3 rounded-lg border p-3 text-left transition-colors motion-reduce:transition-none',
                            'hover:bg-accent has-[:focus-visible]:ring-ring/50 has-[:focus-visible]:ring-[3px]',
                            checked && 'border-primary bg-accent',
                          )}
                        >
                          <input
                            type="checkbox"
                            value={option.id}
                            checked={checked}
                            onChange={() =>
                              setSelected((current) => toggleQuizOption(current, option.id))
                            }
                            className="accent-primary size-4 shrink-0"
                          />
                          <span>{option.label}</span>
                        </label>
                      )
                    })}
                  </fieldset>
                </div>
              )}
            </div>

            <DialogFooter className="flex-row justify-end border-t px-4 py-3">
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                {QUIZ_CLOSE_LABEL}
              </Button>
              {finished ? (
                <Button key="retry" type="button" onClick={start}>
                  {QUIZ_RETRY_LABEL}
                </Button>
              ) : (
                <Button key="next" type="submit" disabled={selected.length === 0}>
                  {isLast ? QUIZ_FINISH_LABEL : QUIZ_NEXT_LABEL}
                </Button>
              )}
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </section>
  )
}
