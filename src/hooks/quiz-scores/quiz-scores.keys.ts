export const quizScoresKeys = {
  all: ['quiz-scores'] as const,
  max: () => [...quizScoresKeys.all, 'max'] as const,
}
