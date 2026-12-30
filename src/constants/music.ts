export interface MusicTrack {
  title: string
  /** Ruta servida por la app. Los archivos de `public/` se piden desde la raíz. */
  url: string
}

/**
 * Pistas del reproductor global. Viven en `public/`. La lista conserva este orden (del 1 al 7);
 * la reproducción las recorre en orden aleatorio y, al ingresar, arranca por una al azar.
 * No dejar entradas con URL vacía: esa pista queda muda y corta la secuencia.
 */
export const MUSIC_TRACKS: readonly MusicTrack[] = [
  { title: 'El trato - Cruzando el Charco', url: '/el-trato.webm' },
  { title: 'Sin final - Cruzando el Charco', url: '/sin-final.mp3' },
  { title: 'No te imaginas - ntvg', url: '/no-te-imaginas.mp3' },
  { title: 'Te encontré - Ciro', url: '/te-encontre-acustico.mp3' },
  { title: 'No necesito nada - ntvg', url: '/no-necesito-nada.mp3' },
  { title: 'Difícil - Ciro', url: '/dificil-acustico.mp3' },
  { title: 'Roto - Cruzando el Charco', url: '/roto.mp3' },
  { title: 'Si no es muy tarde - Luciano pereyra', url: '/si-no-es-muy-tarde.mp3' },
  { title: 'Vas a quedarte - The la Planta', url: '/Vas-a-quedarte.mp3' },
  { title: 'Amor de vago - La T y La M', url: '/amor-de-vago.mp3' },
]
