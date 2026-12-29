import { opts, type QuizDefinition, type QuizQuestion } from '@/constants/quiz'

/**
 * Banco de preguntas del Nacho test. Las de abajo son de ejemplo: reemplazalas o sumá más.
 * La primera pregunta del listado aparece siempre como la última del test.
 * `opts` asigna los ids 'a', 'b', 'c'… en orden. `image` es opcional (ej. '/foto.png' en /public).
 */
export const NACHO_TEST_QUESTIONS: QuizQuestion[] = [
  {
    question: '¿Qué le gusta comer?',
    options: opts(
      'Asado',
      'Ensalada',
      'Frutas',
      'Hamburguesas',
      'Sushi',
      'Pastas',
      'Pollo Hervido',
    ),
    correctOptionIds: ['a', 'd', 'e'],
  },
  {
    question: '¿Qué no sabe hacer?',
    options: opts(
      'Ser romántico',
      'Ponerse serio',
      'Cocinar',
      'Andar en bici',
      'Dejar de hacer boludeces',
    ),
    correctOptionIds: ['a', 'b', 'e'],
  },
  {
    question: '¿Qué lo caracteriza?',
    options: opts(
      'Su sentido del humor',
      'El deporte',
      'El orden',
      'La familia',
      'La cocina',
      'La lectura',
      'Ser nerd',
    ),
    correctOptionIds: ['a', 'b', 'd', 'g'],
  },
  {
    question: '¿Qué auto maneja?',
    options: opts('Una Frontier', 'Una Amarok', 'Una Hilux', 'Una RAM'),
    correctOptionIds: ['a'],
  },
  {
    question: '¿De qué club es hincha?',
    options: opts('Tigre', 'River', 'Boca', 'Platense', 'No le gusta el fútbol'),
    correctOptionIds: ['b'],
  },
  {
    question: '¿A qué se debe el nombre de su perro?',
    options: opts(
      'Al pis y la caca',
      'A un ex jugador de River',
      'A un personaje de Dragon Ball',
      'Ya se llamaba así cuando lo adoptó',
    ),
    correctOptionIds: ['b'],
  },
  {
    question: '¿Qué le pasa cuando se va a dormir?',
    options: opts(
      'No para de hablar',
      'Tose',
      'No se queda quieto',
      'Se levanta todo el tiempo',
      'Se tira gases',
    ),
    correctOptionIds: ['a', 'b'],
  },
  {
    question: '¿Qué es super importante para el?',
    options: opts(
      'La familia',
      'Los amigos',
      'La posición de la luna',
      'La política',
      'El trabajo',
      'El deporte',
    ),
    correctOptionIds: ['a', 'b', 'e', 'f'],
  },
  {
    question: '¿De qué trabaja?',
    options: opts(
      'Recursos Humanos',
      'Administración',
      'Programador',
      'Atención al cliente ',
      'No trabaja',
    ),
    correctOptionIds: ['c'],
  },
  {
    question: '¿Qué hace en su trabajo?',
    options: opts(
      'Cosas muy raras',
      'Programar',
      'Dormir siesta',
      'Atender público',
      'Facturación',
      'Limpiar',
    ),
    correctOptionIds: ['a', 'b', 'c'],
  },
  {
    question: '¿Qué bebida toma?',
    options: opts('Champeta', 'Sidra', 'Fernet', 'Vermut', 'Jagger', 'Ramazzotti', 'Cerveza'),
    correctOptionIds: ['a', 'b', 'c', 'd', 'e', 'f'],
  },
  {
    question: '¿Qué dibujos marcaron su infancia?',
    options: opts(
      'Dragon Ball',
      'Los simpsons',
      'El laboratorio de Dexter',
      'Los caballeros del zodiaco',
      'Los teletubies',
      'Los Power Rangers',
    ),
    correctOptionIds: ['a', 'b', 'd'],
  },
  {
    question: '¿Qué banda no iría a ver?',
    options: opts(
      'El plan de la mariposa',
      'Los piojos',
      'Los palmeras',
      'Lali',
      'Damas Gratis',
      'Las pastillas del abuelo',
      'Cruzando el Charco',
    ),
    correctOptionIds: ['d'],
  },
  {
    question: '¿Cómo toma el mate?',
    options: opts('Dulce', 'Amargo', 'Con naranja', 'No toma mate', 'frío'),
    correctOptionIds: ['b'],
  },
  {
    question: '¿Qué tiene al pedo en la casa?',
    options: opts(
      'Figuras coleccionables',
      'Un arcade',
      'Gafas de realidad virtual',
      'Parrilla',
      'Computadoras',
    ),
    correctOptionIds: ['a'],
  },
  {
    question: '¿En qué es experto?',
    options: opts('Astrología', 'Matemática', 'Tecnología', 'Cocina', 'Lectura'),
    correctOptionIds: ['b', 'c'],
  },
  {
    question: '¿Cuál es su hermano/a preferido?',
    options: opts('Nico', 'Angie', 'Cami', 'Luli', 'Clara'),
    correctOptionIds: ['a'],
  },
  {
    question: '¿Cual es su lugar preferido?',
    options: opts('Victoria', 'Pinamar', 'Mendoza', 'Córdoba', 'Capital Federal'),
    correctOptionIds: ['b'],
  },
  {
    question: '¿Qué tiene siempre en la heladera?',
    options: opts(
      'Milanesa de pollo',
      'Carne',
      'Verduras',
      'Tartas congeladas',
      'Soda',
      'Cerveza',
      'Helado',
    ),
    correctOptionIds: ['b', 'd', 'e'],
  },
]

export const NACHO_TEST: QuizDefinition = {
  id: 'nacho-test',
  title: 'Nacho test',
  description: 'Respondé 10 preguntas y descubrí cuánto sabés de Nacho.',
  resultLabel: 'Tu nivel de Nacho es:',
  questions: NACHO_TEST_QUESTIONS,
  firstQuestionAlwaysLast: true,
}
