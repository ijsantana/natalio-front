/** Formato y textos compartidos por los tests de /espacio (men-test, natali-test y nacho-test). */

/** Debe coincidir con `QUIZ_IDS` del worker. */
export type QuizId = 'men-test' | 'natali-test' | 'nacho-test'

export interface QuizOption {
  id: string
  label: string
}

export interface QuizQuestion {
  question: string
  /** Opcional. Para un archivo en /public usar '/nombre.png'; también acepta una URL completa. */
  image?: string
  options: QuizOption[]
  /** Ids de todas las opciones correctas (al menos una). */
  correctOptionIds: string[]
}

export interface QuizDefinition {
  id: QuizId
  title: string
  description: string
  /** Texto que se muestra sobre el porcentaje final. */
  resultLabel: string
  questions: QuizQuestion[]
  /** Si es true, la primera pregunta del listado va siempre al final y el resto es aleatorio. */
  firstQuestionAlwaysLast?: boolean
  /** Cantidad de preguntas por intento. Por defecto QUIZ_QUESTION_COUNT. */
  questionCount?: number
  /** Las primeras N preguntas del listado abren siempre el test, en ese orden. */
  fixedFirstCount?: number
}

/** Cantidad de preguntas por defecto en cada intento. */
export const QUIZ_QUESTION_COUNT = 10

/** Puntaje máximo de cada pregunta. */
export const QUIZ_POINTS_PER_QUESTION = 10

/** Arma las opciones con ids 'a', 'b', 'c'… en el orden en que se escriben. */
export const opts = (...labels: string[]): QuizOption[] =>
  labels.map((label, index) => ({ id: String.fromCharCode(97 + index), label }))

export const QUIZ_BUTTON_LABEL = 'Hacer el test'

export const QUIZ_HINT = 'Podés marcar una o más opciones.'

export const QUIZ_NEXT_LABEL = 'Siguiente'

export const QUIZ_FINISH_LABEL = 'Ver resultado'

export const QUIZ_RETRY_LABEL = 'Hacerlo de nuevo'

export const QUIZ_CLOSE_LABEL = 'Cerrar'

export const QUIZ_MAX_SCORE_LABEL = 'Puntaje máximo'

export const QUIZ_SAVE_ERROR_LABEL = 'No se pudo guardar el puntaje'
