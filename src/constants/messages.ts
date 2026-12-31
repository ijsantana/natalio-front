/**
 * Textos y foto de las pantallas del flujo. Se editan solo desde acá (sin UI ni endpoint).
 */

/** Mensaje de la pantalla de inicio. Los párrafos se separan con una línea en blanco. */
export const WELCOME_MESSAGE = `Hola Nati!!

Sé que esto es lo más loco y nerd que hice jamás en mi vida, y por algo lo hice, porque no quiero que te quedes con ese enojo, no quiero que estés mal, y sobretodo quiero volver a escuchar esa risa de chanchito… Y ojalá sirva para que sigas conociendo esta nueva versión mía, te haga creer en mí y ayude a sanar los errores que cometí hace un año y que aún me duele leerlos…

Bienvenida al sitio oficial de Natalia Varela (Derechos reservados) jajaja… Solo espero que te guste, te distraiga un poco de todo y que seas feliz!!! Para ingresar hacé clic en Acceder.`

/**
 * URL pública (R2) de la foto de inicio. Subir la foto a mano al bucket y pegar la URL.
 * Vacía: la pantalla muestra un marco de reemplazo.
 */
export const HOME_PHOTO_URL = '/Foto_portada.png'

/** Texto debajo de la foto de inicio, antes de los botones. */
export const HOME_INSTRUCTIONS_MESSAGE =
  'Para ingresar haz clic en Acceder, si prefieres huir haz clic en salir.'

/** Texto que aparece en el lugar del botón "Salir" cuando desaparece. */
export const HOME_DONT_RUN_MESSAGE = 'No huyas...'

/** Texto alternativo de la foto de inicio. */
export const HOME_PHOTO_ALT = 'Nosotros'

/**
 * Imagen del header, visible en todas las pantallas (incluido el login). Puede ser la URL pública
 * de R2 o una ruta de `public/` (ej. '/header.png'). Vacía: se muestra un marco de reemplazo.
 */
export const HEADER_IMAGE_URL = '/vaca.PNG'

/** Título fijo del header, visible en todas las pantallas. */
export const APP_TITLE = 'Natalio-App'

/** Texto alternativo de la imagen del header. */
export const HEADER_IMAGE_ALT = 'Vaquita de peluche'

/** Título grande de la pantalla de perdón (antes de entrar al espacio). */
export const FINAL_CONGRATS_MESSAGE = 'Antes de entrar…'

/** Texto debajo del título (debe terminar en "¿me perdonas?"). */
export const FINAL_PROMPT_MESSAGE =
  'Para acceder tienes que responder la siguiente pregunta: ¿Me perdonas por ser tan boludo y cobarde?'

/** Texto del botón en /espacio que abre la trivia. */
export const TRIVIA_BUTTON_LABEL = 'Trivia'

/**
 * Mensaje de bienvenida visible en /espacio (misma tipografía/ancho que la carta).
 * Los párrafos se separan con una línea en blanco.
 */
export const INITIAL_MESSAGE = `Bienvenida Nati!!! Este es tu propio Sitio

...

Me cuesta creer que está todo bien... Pero voy a respetar tu espacio para que superes la decepción... Gracias por entender que fue sólo un error involuntario y aceptar mis disculpas por eso... y acepto tus disculpas por la reacción que tuviste conmigo...

Este tiempo también me viene bien a mi para pensar un poco, sanar las heridas de los impulsos desmedidos y seguir adelante... Pensandolo en frío necesito alejarme un poco y pensar... Me afecta absolutamente todo, estoy muy triste, no se si puedo recibir mas golpes... y necesito volver a ser yo, el pibe que nada le afecta y siempre tiene una sonrisa o algun chiste preparado, necesito volver a ser ese pibardo...

Y Como dije antes, solo era cuestión de soltarse y nada de esto importaría o tendría sentido... Seríamos solo nosotros... La incertidumbre y la indecisión nos llevan a esto... Si nos soltáramos sería todo tan simple... Familia, amigos, charlas, mates, risas, escapadas, salidas, viajes, pinamar, nosotros, piscu y pepino jaja... Solo 300 metros nos separan de ser felices...

Voy a bloquear todo tipo de mensajes en la web y dejar de hacerle mantenimiento y actualizaciones, así respeto nuestro espacio y decisión... Y el día que volvamos a conectar y a ser los de antes, la reactivaré y la seguiremos construyendo juntos... 

Para lo que necesites estoy... Si estas mal, necesitas descargar, charlar o simplemente necesitas volver a saber de mí, solo desbloqueame y ahi voy a estar...Un beso grande!!! y Feliz 2027!!! Te quiero!

...

En esta web vas a encontrar mi respuesta a tu carta, fotos y videos, publicaciones, juegos, ver destinos que compartimos, resolver la trivia, y hasta un chat para compartir mensajes.

Podes leer todas las veces que quieras la respuesta a tu carta y resolver la trivia.`

/** Texto del botón que abre el modal con la carta. */
export const LETTER_BUTTON_LABEL = 'Respuesta a tu Carta'

/** Título de la sección de juegos en /espacio. */
export const GAMES_TITLE = 'Juegos:'

export const GAME_INTRO_MESSAGE =
  'En este juego vas a tener 30 segundos para apagar todas las velas que puedas usando el muy útil apagador de velas.'

/** Texto del botón en /espacio que abre el juego de velas. */
export const CANDLE_GAME_BUTTON_LABEL = 'Apagate unas velas'

/** Título del modal del juego de velas. */
export const CANDLE_GAME_DIALOG_TITLE = 'Apagate unas velas'

/** Etiqueta del tiempo restante de la partida. */
export const CANDLE_GAME_TIME_LABEL = 'Tiempo'

/** Etiqueta del puntaje de la partida. */
export const CANDLE_GAME_SCORE_LABEL = 'Puntaje'

/** Texto del botón para volver a jugar al terminar. */
export const CANDLE_GAME_PLAY_AGAIN_LABEL = 'Jugar de nuevo'

/** Prefijo del puntaje máximo en /espacio. */
export const CANDLE_GAME_MAX_SCORE_LABEL = 'Puntaje máximo'

/** Título del modal de la carta. */
export const LETTER_DIALOG_TITLE = 'Respuesta a tu Carta'

/**
 * Carta larga: se muestra en un modal desde /espacio.
 * Los párrafos se separan con una línea en blanco.
 */
export const FINAL_MESSAGE = `Bienvenida Nati!!! 

Me da un poco de vergüenza esto que acabo de hacer jajajaj, pero es una forma de manifestarte lo que me pasa cuando te veo o te pienso, me salen estas ideas locas, y pueden salir muchas mas… Realmente me gusta esta nueva versión mía, más sensible, abierto y sorpresivo… así que, gracias por potenciarme…

Esta web la armé como respuesta a tu carta… Estos días la volví a leer una y otra vez… Duele cada palabra de la carta, y duele mucho más con todo lo que me vino pasando... Literal me cagaste a patadas estando en el piso jajaja… Pero no quiero ir a ese punto, ni hacer foco en eso, ni reclamarte nada. Te prometí que iba a cuidar esto, quiero cuidar el amor que nos queda, y planeo seguir firme con eso aunque estemos juntos o distanciados… 

Sólo quería decirte que me dolió cada reclamo que me escribiste, pero sobretodo los de hace un año, los cuales siempre quise olvidar e intentar remediar… Son esos errores los que nos llevaron a este punto, todo lo que pasó después fue solo una consecuencia de haber huido y ocultar lo que nos pasaba… Aún cargo con esa culpa y se que la voy a cargar el resto de mi vida… Mi intención todo este tiempo fue tratar de recomponer la relación, que vuelvas a confiar en mí, que superes esos miedos que yo mismo te generé, y que finalmente logres perdonarme, pero con el corazón. Aún no sé porque tomé esas decisiones en el pasado, me dejé llevar por la depresión y tapar lo que me pasaba huyendo, sin darme cuenta del daño que te estaba haciendo y a mí también...

Mi intención con este regalo no es para que lo volvamos a intentar, sé que tomaste una decisión y tengo que aceptarla por más que duela.. Sino que mi intención es que me creas en todo lo que te digo, en remediar mis errores del pasado y en quitarte ese enojo generado por todo lo que te está pasando, y que veas las cosas de una forma diferente. Estoy segurísimo que esa carta fue una consecuencia de todo lo que te pasa, temas propios y externos que estas atravesando, y sé que la vida te está golpeando una y otra vez. Por eso, tengo la percepción que con esta carta buscaste descargar y canalizar todo tu enojo en mí, y terminaste explotando removiendo un montón de cosas del pasado que venías tapando… Entiendo que aún no sanen, pero sabes que hace meses busco remediar y que superes esos errores de 2025…

Estos últimos meses dejé todo para que me creyeras, sufrí sabiendo que te estaba perdiendo, pero ni así me bajaba del barco… Muchas veces omití situaciones que me dolieron, pero las omitía porque siempre tuve un mismo objetivo, que vuelvas a confiar en mí y olvides el pasado (que claramente no lo superas aún jaja). Siempre quise que volvamos a desconectar como esa última noche en paranoli/babylon, no me la olvido jamás… Esa noche volvimos a 2025.. Pero bueno, el fin de mi web es que estés bien, te distraigas un rato, te rías y te sigas sorprendiendo de mis locuras… Solo espero haberte robado una sonrisa de chancho y un llanto de felicidad…

Sé que tenes una decisión tomada con esa carta… Duele pensarlo, duele perderte, pero me quedo con que todo esto me sirvió de aprendizaje, sirvió para redescubrirme, sirvió para que deje de ser esa persona superficial a la que todas las balas le rebotaban, pero sobretodo, me sirvió para ser mejor persona y no voy a cambiarlo, no quiero volver a ser esa persona del pasado, amo lo que soy ahora y siento que me reencontré… Sólo espero que esta web sirva para que un día me perdones de verdad, con el corazón y si me lo decís en persona mejor, no importa si es en un año o dos… Solo pensalo y decimelo... todo se puede arreglar y solucionar, depende de nosotros...

No sé si aún me seguís amando o no, pero no quiero que esa luz se apague.. quiero seguirte cruzando y que se me erice la piel… Gracias por hacerme tan feliz, y perdón por haber tirado todo a la basura... Lo tenemos todo para formar algo hermoso, y yo lo arruiné. Traté de arreglarlo, pero no alcanzó... Si un día queres seguir conociendo esta nueva versión mía, sabes donde encontrarme... Y podemos volver a ser nosotros y recuperar a las polillas...

Me quedo con todos los recuerdos, momentos, risas, llantos.. Por eso acá abajo cargué algunas fotos, pero vos también podes subir las fotos o videos que quieras recordar y revivir cada vez que ingreses al sitio. También hay un chat donde podemos recordar momentos, sentimientos o simplemente dejarnos un mensaje…  La web va a estar ahí cada vez que quieras releerla, ver recuerdos, agregar fotos o simplemente dejarme un mensaje… Lo que sí, primero está la trivia jajaja… 

Espero haberte sorprendido, y espero que te haga perder el miedo y el enojo que acumulaste todos estos meses... ¿Está bien tener miedo a que pasará?, yo creo que sí... El tema es que ese miedo no decida por nosotros...

No te des una idea lo que te quiero! Y gracias por alegrarme el día preguntándome como me fue en el doc…`

/** Título de la sección de fotos y videos en /espacio. */
export const GALLERY_TITLE = 'Fotos y videos'

/** Título de la sección de publicaciones en /espacio. */
export const PUBLICATIONS_TITLE = 'Publicaciones'

/** Texto justo antes de la sección de publicaciones. */
export const PUBLICATION_INTRO_MESSAGE =
  'Acá podés subir publicaciones dejando una imagen junto con un mensaje, anécdota, problema que quieras descargar, o cualquier cosa que vos quieras compartirme. Este espacio lo armé porque no nos tenemos en instagram jajaja...'

/** Título de la sección de planes y citas en /espacio. */
export const CALENDAR_TITLE = 'Planes y citas'

/** Texto entre la galería de fotos y el calendario de planes. */
export const CALENDAR_INTRO_MESSAGE =
  'Si volves a confiar en mí y en algún momento futuro necesitas verme, o simplemente distraerte, solo tenes que crear un nuevo plan y ahí voy a estar.'

/** Texto justo antes del botón de la encuesta de satisfacción. */
export const SURVEY_INTRO_MESSAGE =
  'Al finalizar puedes completar la encuesta de satisfacción. Si necesitas contactar a atención al cliente o simplemente dejar un mensaje, puedes abrir el chat. Ahora si alguno está online se verá un circulo verde en el chat!!'

/** Texto justo debajo del botón de la encuesta de satisfacción (`\n` = salto de línea). */
export const SURVEY_OUTRO_MESSAGE =
  'Gracias por visitar el sitio oficial de Natalia!! Espero que te haya gustado!!\nTe quiero y espero verte nuevamente en la web!!'

/** Modal de confirmación. */
export const CONFIRM_TITLE = '¿Estás segura?'
export const CONFIRM_YES_LABEL = 'Sí'
export const CONFIRM_NO_LABEL = 'No'
/** Texto en que se transforma el "No" al posar el cursor. */
export const CONFIRM_NO_HOVER_LABEL = 'Sí, obvio'
