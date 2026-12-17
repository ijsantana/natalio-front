import type { TriviaOptionId, TriviaQuestion } from '@/constants/trivia'

export type TriviaResult =
  { kind: 'next'; index: number } | { kind: 'restart'; index: 0 } | { kind: 'completed' }

/**
 * Evalúa una respuesta: acierto → siguiente pregunta (o fin si era la última);
 * error → vuelve a la primera.
 */
export function evaluateAnswer(
  questions: readonly TriviaQuestion[],
  currentIndex: number,
  selected: TriviaOptionId,
): TriviaResult {
  const question = questions[currentIndex]
  if (question?.correctOptionId !== selected) {
    return { kind: 'restart', index: 0 }
  }
  const nextIndex = currentIndex + 1
  return nextIndex >= questions.length ? { kind: 'completed' } : { kind: 'next', index: nextIndex }
}
