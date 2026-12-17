export interface MusicTrack {
  title: string
  /** Ruta servida por la app. Los archivos de `public/` se piden desde la raíz. */
  url: string
}

/**
 * Pista del reproductor global. Vive en `public/` y se reproduce en bucle.
 * Una URL vacía deja la pista sin audio.
 */
export const MUSIC_TRACKS: readonly MusicTrack[] = [
  { title: 'El trato', url: '/eltrato.webm' },
]
