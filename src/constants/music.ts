export interface MusicTrack {
  title: string
  /** Ruta servida por la app. Los archivos de `public/` se piden desde la raíz. */
  url: string
}

/**
 * Pistas del reproductor global. Viven en `public/`. Con una sola pista se repite en bucle; con
 * varias suenan en orden, una tras otra, y después de la última vuelve la primera.
 * No dejar entradas con URL vacía: esa pista queda muda y corta la secuencia.
 */
export const MUSIC_TRACKS: readonly MusicTrack[] = [
  { title: 'El trato', url: '/eltrato.webm' },
  { title: 'Te encontré (Acústico)', url: '/te-encontre-acustico.mp3' },
  { title: 'Sin final', url: '/Sin%20Final.mp3' },
  { title: 'No te imaginas', url: '/ntvg-no_te_imaginas.mp3' },
  { title: 'No necesito nada', url: '/No%20Te%20Va%20Gustar%20-%20No%20necesito%20nada.mp3' },
]
