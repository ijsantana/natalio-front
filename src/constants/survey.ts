export const SURVEY_MAX_RATING = 5

/** Preguntas de la encuesta de satisfacción. `key` = campo del body y columna de la tabla `survey`. */
export const SURVEY_QUESTIONS = [
  { key: 'webSatisfaction', label: '¿Qué tan satisfecha estás con la web?' },
  { key: 'expectationsMet', label: '¿El servicio cumplió con tus expectativas?' },
  { key: 'wouldRevisit', label: '¿Volverías a visitar el sitio?' },
  { key: 'wouldRecommend', label: '¿Le recomendarías este sitio a un amigo?' },
  { key: 'emotionReceived', label: '¿Cuánta fue la emoción recibida?' },
  { key: 'likesNewVersion', label: '¿Cuánto te gusta esta nueva versión mía?' },
  { key: 'angerLevel', label: '¿Qué tan enojada seguís conmigo?' },
  { key: 'trust', label: '¿Cuánto confiás en mí?' },
  { key: 'loveLeft', label: '¿Cuánto amor queda en ese corazón?' },
] as const

export type SurveyQuestionKey = (typeof SURVEY_QUESTIONS)[number]['key']
