export const candleScoresKeys = {
  all: ['candle-scores'] as const,
  max: () => [...candleScoresKeys.all, 'max'] as const,
}
