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

/** Última pregunta de la encuesta: respuesta Si o No. Se guarda así en la base. */
export const SURVEY_YES_NO_QUESTION = {
  key: 'inLove',
  label: 'Estás enamorada de mi?',
} as const

export const SURVEY_YES_NO_OPTIONS = ['Si', 'No'] as const
export type SurveyYesNo = (typeof SURVEY_YES_NO_OPTIONS)[number]

/** Cantidad total de preguntas, incluidas las de estrellas y la de Si/No. */
export const SURVEY_QUESTION_COUNT = SURVEY_QUESTIONS.length + 1
