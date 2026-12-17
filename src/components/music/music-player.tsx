'use client'

import { ChevronDown, Music, Pause, Play, SkipBack, SkipForward } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { useMusic } from '@/providers/music-provider'

/**
 * Mini reproductor en la esquina inferior izquierda. Compacto (solo un botón) o expandido
 * con pista, controles y volumen. En 360 px no llega al ícono de chat (abajo a la derecha).
 */
export function MusicPlayer() {
  const { track, index, tracks, volume, isPlaying, toggle, next, previous, setVolume } = useMusic()
  const [expanded, setExpanded] = useState(false)
  const hasAudio = Boolean(track?.url)

  if (!expanded) {
    return (
      <Button
        type="button"
        size="icon"
        variant="secondary"
        onClick={() => setExpanded(true)}
        aria-label={`Reproductor: ${isPlaying ? 'sonando' : 'en pausa'}. Abrir controles`}
        aria-expanded={false}
        className="size-12 rounded-full shadow-lg"
      >
        <Music
          className={
            isPlaying ? 'text-primary size-5 animate-pulse motion-reduce:animate-none' : 'size-5'
          }
        />
      </Button>
    )
  }

  return (
    <div
      role="group"
      aria-label="Reproductor de música"
      className="bg-card flex w-[min(17rem,calc(100vw-6.5rem))] flex-col gap-1 rounded-xl border p-2 shadow-lg"
    >
      <p className="text-muted-foreground truncate px-1 text-xs" aria-live="polite">
        {track?.title ?? 'Sin pista'} · {index + 1}/{tracks.length}
        {!hasAudio && ' (sin audio)'}
      </p>
      <div className="flex items-center gap-1">
        <Button
          type="button"
          size="icon"
          variant="ghost"
          onClick={previous}
          aria-label="Pista anterior"
        >
          <SkipBack className="size-4" />
        </Button>
        <Button
          type="button"
          size="icon"
          onClick={toggle}
          disabled={!hasAudio}
          aria-label={isPlaying ? 'Pausar' : 'Reproducir'}
        >
          {isPlaying ? <Pause className="size-4" /> : <Play className="size-4" />}
        </Button>
        <Button
          type="button"
          size="icon"
          variant="ghost"
          onClick={next}
          aria-label="Pista siguiente"
        >
          <SkipForward className="size-4" />
        </Button>
        <input
          type="range"
          min={0}
          max={1}
          step={0.05}
          value={volume}
          onChange={(event) => setVolume(Number(event.target.value))}
          aria-label="Volumen"
          className="accent-primary h-11 min-w-12 flex-1"
        />
        <Button
          type="button"
          size="icon"
          variant="ghost"
          onClick={() => setExpanded(false)}
          aria-label="Minimizar reproductor"
          aria-expanded
        >
          <ChevronDown className="size-4" />
        </Button>
      </div>
    </div>
  )
}
