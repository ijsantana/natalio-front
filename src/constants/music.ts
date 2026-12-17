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
  { title: 'El trato', url: '/el-trato.webm' },
  { title: 'Sin final', url: '/sin-final.mp3' },
  { title: 'No te imaginas', url: '/no-te-imaginas.mp3' },
  { title: 'Te encontré (Acústico)', url: '/te-encontre-acustico.mp3' },
  { title: 'No necesito nada', url: '/no-necesito-nada.mp3' },
  { title: 'Difícil (Acústico)', url: '/dificil-acustico.mp3' },
]
