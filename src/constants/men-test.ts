import { opts, type QuizDefinition, type QuizQuestion } from '@/constants/quiz'

/** `opts` asigna los ids 'a', 'b', 'c'… en orden. `image` es opcional. */
/** Las primeras 8 preguntas aparecen siempre; las otras 7 se sortean entre las restantes. */
/** Banco de preguntas del Test de pibardo. Las de abajo son de ejemplo: reemplazalas o sumá más. */
export const MEN_TEST_QUESTIONS: QuizQuestion[] = [
  {
    question: 'Qué mingitorio/s usarías?',
    image: '/Mingitorios1.png',
    options: opts('1', '2', '3', '4'),
    correctOptionIds: ['a', 'd'],
  },
  {
    question: 'Qué mingitorio/s usarías?',
    image: '/Mingitorios2.png',
    options: opts('1', '2', '3'),
    correctOptionIds: ['c'],
  },
  {
    question: 'Qué mingitorio/s usarías?',
    image: '/Mingitorios3.png',
    options: opts('1', '2', '3'),
    correctOptionIds: ['b'],
  },
  {
    question: 'Qué mingitorio/s usarías?',
    image: '/Mingitorios4.png',
    options: opts('1', '2', '3'),
    correctOptionIds: ['b'],
  },
  {
    question: 'Qué mingitorio/s usarías?',
    image: '/Mingitorios5.png',
    options: opts('1', '2', '3', '4', '5', '6'),
    correctOptionIds: ['f'],
  },
  {
    question: 'Qué mingitorio/s usarías?',
    image: '/Mingitorios6.png',
    options: opts('1', '2', '3', '4', '5'),
    correctOptionIds: ['c'],
  },
  {
    question: 'A donde apuntas en el inodoro?',
    image: '/Inodoro.jpeg',
    options: opts('D4', 'D8', 'F5', 'G2', 'A1', 'E5', 'G7'),
    correctOptionIds: ['a', 'c'],
  },
  {
    question: 'Qué ves en la imagen?',
    image: '/Salero.jpeg',
    options: opts('Un Salero', '4-3-3', '4-3-1-2', '3-4-3', '4-4-2', '5-3-2', '4-2-3-1'),
    correctOptionIds: ['b', 'c'],
  },
  {
    question: '¿Qué selecciones fueron campeonas del mundo?',
    options: opts('Argentina', 'Portugal', 'Uruguay', 'Países Bajos'),
    correctOptionIds: ['a', 'c'],
  },
  {
    question: '¿Qué se considera gay?',
    options: opts('Ronda de picos', 'Jugar al paddle', 'No comer asado', 'Hablar de pitos'),
    correctOptionIds: ['b', 'c'],
  },
  {
    question: '¿Qué se contesta si te consultan por un abogado?',
    options: opts('No conozco', 'Tengo un amigo', 'El que tengo acá colgado', 'Te averiguo'),
    correctOptionIds: ['c'],
  },
  {
    question: '¿Qué está prohibido en un partido de fútbol con amigos?',
    options: opts(
      'No querer atajar',
      'Ir con la camiseta, el short y las medias del mismo equipo',
      'Patear fuerte',
      'Pegar patadas',
      'llegar 5 min tarde',
      'llorar una falta',
    ),
    correctOptionIds: ['a', 'b'],
  },
  {
    question: '¿De qué no se habla en una juntada?',
    options: opts('Amores', 'Fútbol', 'Política', 'Trabajo', 'Videojuegos', 'Música'),
    correctOptionIds: ['a'],
  },
  {
    question: '¿Cuáles son personajes de Dragon Ball?',
    options: opts('Goku', 'Vegeta', 'Naruto', 'Piccolo', 'Homero'),
    correctOptionIds: ['a', 'b', 'd'],
  },
  {
    question: '¿Qué bebida no se puede pedir?',
    options: opts('Fernet', 'Campari', 'Vino', 'Daikiri', 'Cerveza'),
    correctOptionIds: ['d'],
  },
  {
    question: '¿Cuáles son consolas de videojuegos?',
    options: opts('PlayStation', 'Microsoft', 'Xbox', 'Nintendo Switch', 'Assus', 'Tesla'),
    correctOptionIds: ['a', 'c', 'd'],
  },
  {
    question: '¿Qué está prohibido en un asado con amigos?',
    options: opts(
      'Llevar ensalada',
      'Comer parado',
      'Pedir plato y cubiertos',
      'No comer chori',
      'Llegar tarde',
    ),
    correctOptionIds: ['a', 'c'],
  },
  {
    question: '¿Qué cartas del truco valen más que el 3?',
    options: opts(
      'Ancho de espada',
      'Ancho de basto',
      'Cuatro de copas',
      'Siete de espada',
      'Ancho de oro',
    ),
    correctOptionIds: ['a', 'b', 'd'],
  },
  {
    question: '¿Que haces si tenes que tirarte un gas?',
    options: opts(
      'Haces que suene',
      'Te alejas para tirarlo',
      'Lo tiras en silencio y culpas a otro',
      'Te acercas al grupo para que se lo fumen',
    ),
    correctOptionIds: ['a', 'd'],
  },
  {
    question: '¿Si te estas cagando en casa ajena, que haces?',
    options: opts(
      'Te vas',
      'Te aguantas',
      'Vas rápido y en silencio para que nadie sepa',
      'Le detonas el baño y lo decis con orgullo',
    ),
    correctOptionIds: ['d'],
  },
  {
    question: '¿Qué se hace cuando te sacan una foto?',
    options: opts(
      'Sonreís',
      'Levantas el pulgar',
      'Te lo apoyas a un amigo',
      'Cerras los ojos',
      'Te peinas',
    ),
    correctOptionIds: ['a', 'c'],
  },
  {
    question: '¿Qué se hace en una playa',
    options: opts('Nadar', 'Tomar sol', 'Leer', 'Armar un castillo', 'Dibujar un pito en la arena'),
    correctOptionIds: ['a', 'd', 'e'],
  },
  {
    question: '¿Cómo se come el helado en una juntada?',
    options: opts('Todos del mismo pote', 'Con la mano', 'Cada uno se sirve', 'Con cucuruchos'),
    correctOptionIds: ['a'],
  },
  {
    question: '¿Qué pasa si te sentis mal',
    options: opts(
      'Es el fin del mundo',
      'Ibupirac y se sigue',
      'Voy a la guardia',
      'Voy a la farmacia',
    ),
    correctOptionIds: ['a'],
  },
  {
    question: '¿Si te preguntan cual es tu ascendente, que contestas?',
    options: opts(
      'Ascendente en pelotudo',
      'No tengo idea',
      'Que es un ascendente?',
      'Decís tu ascendente',
      'Tiras signo al azar para quedar bien',
    ),
    correctOptionIds: ['a'],
  },
  {
    question: 'Si sos malo jugando al futbol, que no podes hacer?',
    options: opts(
      'Jugar de delantero',
      'Defender',
      'Patear penales',
      'Ir al arco',
      'Usar medias cortas',
      'Usar botines llamativos',
      'Usar la camiseta de Messi',
    ),
    correctOptionIds: ['c', 'e', 'f'],
  },
  {
    question: 'Si te mencionan un permatrago, un crotofroto o un padalustro, que haces?',
    options: opts(
      'No le doy importancia',
      'Pregunto que es',
      'Me río y pregunto que es',
      'Le digo que es un pelotudo',
    ),
    correctOptionIds: ['c'],
  },
  {
    question: 'Si caminas por esta vereda, que haces?',
    image: '/vereda.jpg',
    options: opts(
      'No le doy importancia',
      'No piso las baldosas negras',
      'Camino normalmente',
      'Me pongo a bailar',
    ),
    correctOptionIds: ['b'],
  },
  {
    question: 'Que es esta imagen?',
    image: '/magios.jpg',
    options: opts('Un club de fútbol', 'Los magios', 'Un videojuego', 'Un superhéroe'),
    correctOptionIds: ['b'],
  },
  {
    question: 'Que ves en la imagen?',
    image: '/spiderman.png',
    options: opts('El hombre araña', 'Un par de tetas', 'Una máscara', 'No se que es'),
    correctOptionIds: ['a'],
  },
  {
    question: 'Quién es?',
    image: '/peter.webp',
    options: opts('Homero Simpson', 'Frank Drebin', 'Peter Griffin', 'Bender Rodriguez'),
    correctOptionIds: ['c'],
  },
  {
    question: 'Si te tiras un gas en la pileta, que haces?',
    options: opts(
      'Le presto atención a las burbujas',
      'Me alejo nadando',
      'Me lo aguanto',
      'Salgo de la pileta',
    ),
    correctOptionIds: ['a'],
  },
  {
    question: 'Si te preguntan que es un lider, que contestas?',
    options: opts(
      'Mi jefe',
      'Alguien que ejerce liderazgo',
      'Nananananana lider',
      'Persona influyente positivamente',
    ),
    correctOptionIds: ['c'],
  },
  {
    question: 'Si vas a un lago/río, que es lo primero que harías?',
    options: opts('Sapitos con una piedra', 'Apreciar el paisaje', 'Tomar fotos', 'Preparar mate'),
    correctOptionIds: ['a'],
  },
  {
    question: 'Si le queres escribir un mensaje en el vidrio del auto a un amigo, que haces?',
    options: opts(
      'Pones tu nombre',
      'Dibujas un pito',
      'No se dibujan los autos de amigos',
      'Dibujas un corazón',
    ),
    correctOptionIds: ['b'],
  },
  {
    question: 'Quién es el Bananero?',
    image: '/bananero.PNG',
    options: opts('1', '2', '3', '4', '5', '6'),
    correctOptionIds: ['c'],
  },
  {
    question: 'Si te preguntan cual es tu posición favorita, que contestas?',
    options: opts('De volante', 'En cuatro', 'El misionero', 'De falso nueve', 'El 69'),
    correctOptionIds: ['a', 'd'],
  },
  {
    question: '¿Cuando te pones una camiseta de fútbol?',
    options: opts(
      'De vacaciones',
      'Para salir',
      'Para jugar al fútbol',
      'Para estar en casa',
      'Para ir a la playa',
    ),
    correctOptionIds: ['a', 'c', 'e'],
  },
  {
    question: '¿Qué usas para dormir?',
    options: opts('Piyama', 'Short de fútbol', 'Bóxer', 'Vestido', 'Desnudo'),
    correctOptionIds: ['b', 'c'],
  },
  {
    question: '¿Qué significa sape!?',
    options: opts('sapeeee!', 'Un no binario de un sapo', 'Que bien!', 'Si', 'No te entiendo'),
    correctOptionIds: ['a'],
  },
  {
    question: '¿Cuales son videojuegos?',
    options: opts('Age of Empires', 'Lol', 'Docker', 'Avengers', 'Call of Duty', 'Avatar', 'MLS'),
    correctOptionIds: ['a', 'b', 'e'],
  },
  {
    question: '¿Cual no es una liga de Fútbol?',
    options: opts('Premier', 'La Liga', 'Championship', 'NFL', 'Serie A', 'Brasileirao'),
    correctOptionIds: ['d'],
  },
]

export const MEN_TEST: QuizDefinition = {
  id: 'men-test',
  title: 'Test del pibardo',
  description:
    'Respondé 15 preguntas y descubrí qué porcentaje de pibardo tenés. Puede existir una o mas respuestas',
  resultLabel: 'Tu nivel de pibardo es:',
  questions: MEN_TEST_QUESTIONS,
  questionCount: 15,
  fixedFirstCount: 8,
}
