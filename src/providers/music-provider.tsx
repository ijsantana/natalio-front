'use client'

import { createContext, useContext } from 'react'
import { useAudioPlayer } from '@/hooks/music/use-audio-player'

type MusicContextValue = Omit<ReturnType<typeof useAudioPlayer>, 'audioProps'>

const MusicContext = createContext<MusicContextValue | null>(null)

/** Monta el único `<audio>` de la app: vive en el layout, así no se corta al navegar. */
export function MusicProvider({ children }: { children: React.ReactNode }) {
  const { audioProps, ...value } = useAudioPlayer()

  return (
    <MusicContext.Provider value={value}>
      {children}
      <audio {...audioProps} />
    </MusicContext.Provider>
  )
}

export function useMusic(): MusicContextValue {
  const context = useContext(MusicContext)
  if (!context) {
    throw new Error('useMusic debe usarse dentro de MusicProvider')
  }
  return context
}
