/** Body de `POST /candle-scores`. */
export type SubmitCandleScoreBody = {
  score: number
}

/** Respuesta del worker al guardar un puntaje. */
export type CandleScore = {
  id: number
  userId: number | null
  score: number
  createdAt: number
}

/** Respuesta de `GET /candle-scores/max`. */
export type CandleScoreMax = {
  maxScore: number | null
}
