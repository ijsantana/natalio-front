'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { MUSIC_TRACKS } from '@/constants/music'
import {
  clampVolume,
  DEFAULT_PLAYER_STATE,
  nextIndex,
  parsePlayerState,
  PLAYER_STORAGE_KEY,
  previousIndex,
  serializePlayerState,
  type PlayerState,
} from '@/lib/music/player-state'

/**
 * Lógica del reproductor sobre un `<audio>` nativo (se monta una sola vez en el layout).
 * - `start()` se llama desde un gesto del usuario (Siguiente en inicio) y arranca la música.
 * - Si el navegador bloquea la reproducción (p. ej. tras recargar), se reanuda con el primer gesto.
 */
export function useAudioPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [state, setState] = useState<PlayerState>(DEFAULT_PLAYER_STATE)
  const [hydrated, setHydrated] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const trackCount = MUSIC_TRACKS.length
  const track = MUSIC_TRACKS[state.index]

  // Restaura pista, estado y volumen guardados (solo en el cliente).
  useEffect(() => {
    // Lectura única de localStorage tras montar (no se puede en el render por SSR).
    setState(parsePlayerState(globalThis.localStorage.getItem(PLAYER_STORAGE_KEY), trackCount))
    setHydrated(true)
  }, [trackCount])

  useEffect(() => {
    if (hydrated) {
      globalThis.localStorage.setItem(PLAYER_STORAGE_KEY, serializePlayerState(state))
    }
  }, [state, hydrated])

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = state.volume
    }
  }, [state.volume])

  // Con una sola pista se repite en bucle; con varias, `onEnded` pasa a la siguiente y, tras la
  // última, vuelve a la primera. Se asigna por propiedad (no como atributo JSX) para que el HTML
  // del servidor y el del cliente coincidan al hidratar.
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.loop = Boolean(track?.url) && trackCount === 1
    }
  }, [track?.url, trackCount])

  // Reproduce o pausa según lo que el usuario quiere; si el navegador lo bloquea espera un gesto.
  useEffect(() => {
    const audio = audioRef.current
    if (!audio || !hydrated) {
      return
    }
    if (!state.playing || !track?.url) {
      audio.pause()
      return
    }

    let cleanup: (() => void) | undefined
    audio.play().catch(() => {
      const resume = () => void audio.play().catch(() => undefined)
      globalThis.addEventListener('pointerdown', resume, { once: true })
      globalThis.addEventListener('keydown', resume, { once: true })
      cleanup = () => {
        globalThis.removeEventListener('pointerdown', resume)
        globalThis.removeEventListener('keydown', resume)
      }
    })
    return () => cleanup?.()
  }, [state.playing, state.index, track?.url, hydrated])

  const start = useCallback(() => {
    setState((s) => ({ ...s, playing: true }))
    // Dentro del gesto del usuario: evita el bloqueo de autoplay.
    void audioRef.current?.play().catch(() => undefined)
  }, [])

  const toggle = useCallback(() => setState((s) => ({ ...s, playing: !s.playing })), [])
  const next = useCallback(
    () => setState((s) => ({ ...s, index: nextIndex(s.index, trackCount) })),
    [trackCount],
  )
  const previous = useCallback(
    () => setState((s) => ({ ...s, index: previousIndex(s.index, trackCount) })),
    [trackCount],
  )
  const setVolume = useCallback(
    (volume: number) => setState((s) => ({ ...s, volume: clampVolume(volume) })),
    [],
  )

  const audioProps = {
    ref: audioRef,
    src: track?.url || undefined,
    preload: 'none' as const,
    onPlay: () => setIsPlaying(true),
    onPause: () => setIsPlaying(false),
    // Al terminar una pista pasa a la siguiente (el efecto de reproducción la arranca).
    onEnded: next,
  }

  return {
    tracks: MUSIC_TRACKS,
    track,
    index: state.index,
    volume: state.volume,
    isPlaying,
    wantsPlaying: state.playing,
    start,
    toggle,
    next,
    previous,
    setVolume,
    audioProps,
  }
}
