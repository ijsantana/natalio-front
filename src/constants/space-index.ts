import { CALENDAR_TITLE, GALLERY_TITLE } from '@/constants/messages'
import { TRIPS_TITLE } from '@/constants/trips'

/** Nombre accesible del índice de secciones de /espacio. */
export const SPACE_INDEX_LABEL = 'Secciones'

export const SPACE_SECTION_IDS = {
  home: 'inicio',
  games: 'juegos',
  gallery: 'recuerdos',
  publications: 'publicaciones',
  trips: 'destinos',
  calendar: 'agenda',
  survey: 'encuesta',
} as const

/** Accesos del índice de /espacio, en el mismo orden en que aparecen en la página. */
export const SPACE_INDEX_ITEMS: readonly { id: string; label: string }[] = [
  { id: SPACE_SECTION_IDS.home, label: 'Inicio' },
  { id: SPACE_SECTION_IDS.games, label: 'Juegos' },
  { id: SPACE_SECTION_IDS.gallery, label: GALLERY_TITLE },
  { id: SPACE_SECTION_IDS.publications, label: 'Publicaciones' },
  { id: SPACE_SECTION_IDS.trips, label: TRIPS_TITLE },
  { id: SPACE_SECTION_IDS.calendar, label: CALENDAR_TITLE },
  { id: SPACE_SECTION_IDS.survey, label: 'Encuesta' },
]
