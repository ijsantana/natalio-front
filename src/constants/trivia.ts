export type TriviaOptionId = 'a' | 'b' | 'c' | 'd'

export interface TriviaQuestion {
  id: number
  question: string
  options: { id: TriviaOptionId; label: string }[]
  correctOptionId: TriviaOptionId
}

const opts = (a: string, b: string, c: string, d: string): TriviaQuestion['options'] => [
  { id: 'a', label: a },
  { id: 'b', label: b },
  { id: 'c', label: c },
  { id: 'd', label: d },
]

/** Preguntas de la trivia, en orden. Las opciones se muestran en el orden definido (sin mezclar). */
export const TRIVIA_QUESTIONS: TriviaQuestion[] = [
  {
    id: 1,
    question: '¿Qué se me rompió en estos últimos días?',
    options: opts('El corazón', 'la rodilla', 'la cola', 'Ninguna de las anteriores'),
    correctOptionId: 'b',
  },
  {
    id: 2,
    question: '¿Qué fue lo que más aprendí de vos?',
    options: opts(
      'A ser mejor persona y abrirme',
      'Etapas del Ciclo Menstrual',
      'Los signos del zodíaco',
      'Todas las anteriores',
    ),
    correctOptionId: 'd',
  },
  {
    id: 3,
    question: '¿Qué serie nunca terminamos de ver?',
    options: opts('El Chavo del 8', 'El Marginal', 'El Eternauta', 'Dragon Ball Z'),
    correctOptionId: 'c',
  },
  {
    id: 4,
    question: '¿Cuántos mates me preparaste por la mañana?',
    options: opts('1', '10', 'Perdí la cuenta', 'Ninguno'),
    correctOptionId: 'd',
  },
  {
    id: 5,
    question: '¿Dónde nos dimos nuestro primer beso?',
    options: opts('Babylon', 'Paranoli', 'En casa', 'En lo del chino'),
    correctOptionId: 'a',
  },
  {
    id: 6,
    question: '¿Qué te regalé en Pinamar?',
    options: opts('Una hamburguesa', 'Una vaca', 'Unos churros', 'Un chiste'),
    correctOptionId: 'b',
  },
  {
    id: 7,
    question: '¿Qué noche me di cuenta de que algo más me pasaba?',
    options: opts('En tu balcón', 'En Pinamar', 'En Babylon', 'En casa'),
    correctOptionId: 'a',
  },
  {
    id: 8,
    question: '¿Cuál fue tu primer consejo y lo traté de mejorar?',
    options: opts(
      'Que invierta en Bitcoin',
      'Que te abrace y de la mano más seguido',
      'Que no diga tantas boludeces',
      'Que coma más fruta',
    ),
    correctOptionId: 'b',
  },
  {
    id: 9,
    question: '¿Cuál fue el lugar más random donde hicimos el amor?',
    options: opts(
      'En el monoambiente con Pocho y Vale arriba',
      'En el cuarto compartido del Hostel de Split',
      'En el cuarto compartido en Atenas',
      'Todas las anteriores',
    ),
    correctOptionId: 'd',
  },
  {
    id: 10,
    question: '¿Dónde vivimos unas de las noches que nunca voy a olvidar?',
    options: opts('Oia - Grecia', 'Hvar - Croacia', 'Pinamar', 'Todas las anteriores'),
    correctOptionId: 'd',
  },
  {
    id: 11,
    question: '¿Quién se llevó todos los premios al boludo/a del año?',
    options: opts('Pepino', 'Natalia', 'Piscu', 'Nacho'),
    correctOptionId: 'd',
  },
]

/** Mensaje al fallar (la trivia vuelve a la primera pregunta). */
export const TRIVIA_WRONG_MESSAGE = 'Le pifiaste. Toca arrancar de vuelta jaja.'

/** Mensaje al completar todas las preguntas (trivia opcional desde /espacio). */
export const TRIVIA_SUCCESS_MESSAGE = '¡La completaste con éxito!'
