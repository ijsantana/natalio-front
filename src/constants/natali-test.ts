import { opts, type QuizDefinition, type QuizQuestion } from '@/constants/quiz'

/**
 * Banco de preguntas del Natali test. Las de abajo son de ejemplo: reemplazalas o sumá más.
 * La primera pregunta del listado aparece siempre como la última del test.
 * `opts` asigna los ids 'a', 'b', 'c'… en orden. `image` es opcional (ej. '/foto.png' en /public).
 */
export const NATALI_TEST_QUESTIONS: QuizQuestion[] = [
  {
    question: '¿Qué me enamoró de ella?',
    options: opts(
      'Sus mareos',
      'Su simpleza',
      'Su sonrisa',
      'Su belleza',
      'Su forma de ser',
      'Su concepto de familia y amistad',
      'Sus gustos alimenticios',
      'Sus mates por la mañana',
    ),
    correctOptionIds: ['b', 'c', 'd', 'e', 'f'],
  },
  {
    question: '¿Qué la hace llorar?',
    options: opts(
      'Picar Cebolla',
      'Ser feliz',
      'Estar triste',
      'Estar enamorada',
      'Que la atropelle una bicicleta',
    ),
    correctOptionIds: ['a', 'b', 'c', 'd', 'e'],
  },
  {
    question: '¿Qué no sabe hacer?',
    options: opts(
      'Andar en bici',
      'Cebar mates',
      'Hacer referencias de los simpsons',
      'Cocinar tartas y milanesas',
      'Manejar sus sentimientos y emociones',
    ),
    correctOptionIds: ['a', 'c', 'e'],
  },
  {
    question: '¿Qué le gusta comer?',
    options: opts('Omelette de Queso', 'Pollo Hervido', 'Ensalada', 'Asado', 'Papitas', 'Pizza'),
    correctOptionIds: ['b', 'c', 'e'],
  },
  {
    question: '¿Cuando se marea?',
    options: opts(
      'En un barco',
      'Caminando',
      'En el asiento de atras de un auto',
      'En una calesita',
      'En la cama',
    ),
    correctOptionIds: ['a', 'c', 'd'],
  },
  {
    question: '¿Por qué no viaja en el asiento de atras en un auto?',
    options: opts(
      'Le parece incómodo',
      'Es una reina y no viaja atrás',
      'De malcriada',
      'Se marea',
      'No puede cambiar la música',
    ),
    correctOptionIds: ['d'],
  },
  {
    question: '¿De qué club es hincha?',
    options: opts('Tigre', 'River', 'Boca', 'Platense', 'No le gusta el fútbol'),
    correctOptionIds: ['a'],
  },
  {
    question: '¿Cómo se llama su gato?',
    options: opts('Limón', 'Pepino', 'Zapallo', 'Palta', 'Chino Luna'),
    correctOptionIds: ['b'],
  },
  {
    question: '¿En qué se caracteriza su risa?',
    options: opts('Se ríe fuerte', 'Es de chanchito', 'Se ahoga', 'Escupe al reír'),
    correctOptionIds: ['c'],
  },
  {
    question: '¿Qué es super importante para ella?',
    options: opts(
      'La familia',
      'Los amigos',
      'El riesgo país',
      'La guerra en Ucrania',
      'El trabajo',
    ),
    correctOptionIds: ['a', 'b', 'e'],
  },
  {
    question: '¿De qué trabaja?',
    options: opts(
      'Recursos Humanos',
      'Administración',
      'Cocinera',
      'Atención al Cliente',
      'Del payaso Ronald',
    ),
    correctOptionIds: ['a'],
  },
  {
    question: '¿Qué hace en su trabajo?',
    options: opts(
      'Viajar',
      'Auditar locales',
      'Atender público',
      'Control de gastos',
      'Es dueña del Mc',
      'Rajar gente',
    ),
    correctOptionIds: ['a', 'b', 'f'],
  },
  {
    question: '¿Qué bebida toma?',
    options: opts('Champeta', 'Sidra', 'Fernet', 'Vermut', 'Jagger', 'Ramazzotti', 'Aperol'),
    correctOptionIds: ['a', 'b', 'c', 'd', 'e', 'f', 'g'],
  },
  {
    question: '¿Qué la hace tan linda?',
    options: opts(
      'El perfilado de cejas',
      'Su sonrisa',
      'Su forma de ver la vida',
      'Como se viste',
      'Lo bien que canta',
      'Cuando está ebria',
    ),
    correctOptionIds: ['a', 'b', 'c', 'd'],
  },
  {
    question: '¿Qué banda no iría a ver?',
    options: opts(
      'El plan de la mariposa',
      'Los piojos',
      'Los palmeras',
      'Black Sabbath',
      'Damas Gratis',
      'Las pastillas del abuelo',
      'Cruzando el Charco',
    ),
    correctOptionIds: ['d'],
  },
  {
    question: '¿Qué le gusta hacer?',
    options: opts(
      'Leer',
      'Correr',
      'Jugar al gta vi',
      'Ir a recitales',
      'Cocinar',
      'Ver novelas mexicanas',
      'Escabiar',
    ),
    correctOptionIds: ['a', 'b', 'd', 'g'],
  },
  {
    question: '¿Cómo toma el mate?',
    options: opts('Dulce', 'Amargo', 'Con naranja', 'No toma mate', 'frío'),
    correctOptionIds: ['b'],
  },
  {
    question: '¿Qué tiene al pedo en la casa?',
    options: opts(
      'El apagador de velas',
      'La tele',
      '80 mil almohadones',
      'La aspiradora robot',
      'El horno',
      'El balcón',
    ),
    correctOptionIds: ['a', 'c', 'd', 'e'],
  },
  {
    question: '¿En qué es experta?',
    options: opts('Astrología', 'Matemática', 'Tecnología', 'Cocina', 'Lectura'),
    correctOptionIds: ['a', 'e'],
  },
  {
    question: '¿Cuál es su hermano/a preferido?',
    options: opts('Rodri', 'Gonza', 'Marce'),
    correctOptionIds: ['a'],
  },
  {
    question: '¿Cuántos hijos tiene congelados?',
    options: opts('1', '17', '5', '2', '0'),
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
      'Queso fresco',
      'Helado',
    ),
    correctOptionIds: ['a', 'c', 'd', 'e'],
  },
  {
    question: '¿Qué es el "Perlado"?',
    options: opts('Un Ford Ka', 'Un collar', 'Un Yaris', 'Un tesoro', 'Un Mustang'),
    correctOptionIds: ['c'],
  },
  {
    question: '¿Por cual motivo te echaría de la casa?',
    options: opts(
      'Está enojada',
      'Porque está desordenada',
      'Quiere dormir',
      'Se hace popit',
      'Porque no trajiste nada para comer/tomar',
    ),
    correctOptionIds: ['d'],
  },
  {
    question: '¿Donde toma agua?',
    options: opts(
      'En un vaso',
      'En una mamadera',
      'En una botellita',
      'De la canilla',
      'No toma agua',
    ),
    correctOptionIds: ['b'],
  },
  {
    question: 'Para qué mira la luna?',
    options: opts(
      'Para convertirse en hombrelobo',
      'Para llenarse de energías',
      'Para tratar de ver un OVNI',
      'Para pedir un deseo',
      'Nunca lo sabré bien',
    ),
    correctOptionIds: ['b', 'e'],
  },
  {
    question: '¿Qué conceptos compartimos?',
    options: opts('Familia', 'Amigos', 'Hijos', 'Ser felices', 'Viajes'),
    correctOptionIds: ['a', 'b', 'c', 'd', 'e'],
  },
  {
    question: '¿Marca de ropa favorita por lejos?',
    options: opts('Zara', 'Adidas', 'Cheeky', 'Topper', 'HyM'),
    correctOptionIds: ['b'],
  },
  {
    question: '¿Qué tipo de música le gusta?',
    options: opts('Rock', 'Cumbia', 'Cuarteto', 'Metal', 'Electrónica'),
    correctOptionIds: ['a', 'b', 'c'],
  },
]

export const NATALI_TEST: QuizDefinition = {
  id: 'natali-test',
  title: 'Natali quiz',
  description:
    'Respondé 10 preguntas aleatorias y descubrí cuánto sabés de Natali (Pueden existir más de una respuesta correcta). Cualquier queja o reclamo sobre las respuestas podes contactar a servicio del cliente.',
  resultLabel: 'Tu nivel de Natalia es:',
  questions: NATALI_TEST_QUESTIONS,
  firstQuestionAlwaysLast: true,
}
