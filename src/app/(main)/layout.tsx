import { MusicPlayer } from '@/components/music/music-player'
import { FlowProvider } from '@/providers/flow-provider'
import { MusicProvider } from '@/providers/music-provider'

/**
 * Layout del flujo. Reserva la esquina inferior izquierda para el reproductor (el ícono de chat se fija
 * abajo a la derecha en /espacio) y deja padding inferior para que el contenido no quede debajo.
 */
export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <FlowProvider>
      <MusicProvider>
        <div className="relative flex flex-1 flex-col">
          <div className="flex flex-1 flex-col pb-[max(6rem,calc(5rem+env(safe-area-inset-bottom)))]">
            {children}
          </div>
          <div
            data-slot="player"
            className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-[max(1rem,env(safe-area-inset-left))] z-40"
          >
            <MusicPlayer />
          </div>
        </div>
      </MusicProvider>
    </FlowProvider>
  )
}
