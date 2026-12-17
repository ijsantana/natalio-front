'use client'

import { CheckCircle2, Loader2 } from 'lucide-react'
import { useEffect, useState, type Dispatch } from 'react'
import { StarRating } from '@/components/survey/star-rating'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { SURVEY_QUESTIONS } from '@/constants/survey'
import { useSubmitSurvey } from '@/hooks/survey/use-submit-survey'
import { extractErrorMessage } from '@/lib/api/fetchApi'
import { isSurveyComplete, toSubmitSurveyBody, type SurveyAnswers } from '@/lib/survey/survey-form'

/** Modal "Encuesta de satisfacción": 9 preguntas de 1 a 5 estrellas, todas obligatorias. */
export function SurveyDialog({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: Dispatch<boolean>
}) {
  const [answers, setAnswers] = useState<SurveyAnswers>({})
  const submit = useSubmitSurvey()

  // Cada apertura arranca limpia.
  useEffect(() => {
    if (open) {
      setAnswers({})
      submit.reset()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- solo al abrir
  }, [open])

  const body = toSubmitSurveyBody(answers)
  const answered = Object.keys(answers).length

  const onSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    if (!body) return
    try {
      await submit.mutateAsync(body)
    } catch {
      // El error queda en submit.error y se muestra abajo.
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        aria-describedby={undefined}
        data-slot="survey-dialog"
        className="max-h-[90dvh] overflow-y-auto"
      >
        <DialogHeader>
          <DialogTitle>Encuesta de satisfacción</DialogTitle>
        </DialogHeader>

        {submit.isSuccess ? (
          <div role="status" className="flex flex-col items-center gap-4 py-4 text-center">
            <CheckCircle2 className="size-12 text-green-500" />
            <p className="text-lg font-medium">¡Gracias por tus respuestas!</p>
            <Button type="button" onClick={() => onOpenChange(false)}>
              Cerrar
            </Button>
          </div>
        ) : (
          <form onSubmit={(event) => void onSubmit(event)} className="flex flex-col gap-5">
            <ol className="flex flex-col gap-4">
              {SURVEY_QUESTIONS.map((q, index) => (
                <li key={q.key} className="flex flex-col gap-1.5">
                  <span className="text-sm font-medium">
                    {index + 1}. {q.label}
                  </span>
                  <StarRating
                    label={q.label}
                    value={answers[q.key]}
                    disabled={submit.isPending}
                    onChange={(value) => setAnswers((prev) => ({ ...prev, [q.key]: value }))}
                  />
                </li>
              ))}
            </ol>

            {submit.error && (
              <p role="alert" className="text-destructive text-sm">
                {extractErrorMessage(submit.error)}
              </p>
            )}

            <DialogFooter className="items-center sm:justify-between">
              <span className="text-muted-foreground text-sm">
                {answered}/{SURVEY_QUESTIONS.length} respondidas
              </span>
              <div className="flex flex-col-reverse gap-2 sm:flex-row">
                <Button
                  type="button"
                  variant="outline"
                  disabled={submit.isPending}
                  onClick={() => onOpenChange(false)}
                >
                  Cancelar
                </Button>
                <Button type="submit" disabled={!isSurveyComplete(answers) || submit.isPending}>
                  {submit.isPending && <Loader2 className="animate-spin" />}
                  Enviar
                </Button>
              </div>
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  )
}
