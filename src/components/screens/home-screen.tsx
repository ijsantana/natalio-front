'use client'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import {
  HOME_DONT_RUN_MESSAGE,
  HOME_INSTRUCTIONS_MESSAGE,
  HOME_PHOTO_ALT,
  HOME_PHOTO_URL,
  WELCOME_MESSAGE,
} from '@/constants/messages'
import { useVanishOnInteract } from '@/hooks/flow/use-vanish-on-interact'
import { cn } from '@/lib/utils'
import { useFlow } from '@/providers/flow-provider'
import { useMusic } from '@/providers/music-provider'

export function HomeScreen() {
  const { completeStage } = useFlow()
  const { vanished, handlers } = useVanishOnInteract()
  const { start: startMusic } = useMusic()

  return (
    <main className="flex flex-1 items-center justify-center p-4 sm:p-6">
      <Card className="w-full max-w-xl items-center gap-6 p-6 text-center">
        <div className="font-handwritten flex flex-col gap-4 text-justify text-2xl leading-snug hyphens-auto">
          {WELCOME_MESSAGE.split('\n\n').map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        {HOME_PHOTO_URL ? (
          // URL pública de R2 definida en constants/messages.ts (sin optimizador de Next).
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={HOME_PHOTO_URL}
            alt={HOME_PHOTO_ALT}
            className="max-h-[50dvh] w-full rounded-lg object-cover"
          />
        ) : (
          <div
            aria-hidden
            className="bg-muted text-muted-foreground flex aspect-[4/3] w-full items-center justify-center rounded-lg text-sm"
          >
            Foto
          </div>
        )}

        <p className="font-handwritten text-2xl text-balance">{HOME_INSTRUCTIONS_MESSAGE}</p>

        <div className="grid w-full max-w-xs grid-cols-2 gap-6">
          <Button
            variant="info"
            className="w-full"
            onClick={() => {
              // Primer gesto del usuario: habilita y arranca la música.
              startMusic()
              completeStage('inicio')
            }}
          >
            Acceder
          </Button>

          {/* Nunca ejecuta acción: se desvanece al acercarse o tocarlo y, en su lugar, dice "No huyas...". */}
          <div className="relative">
            <Button
              type="button"
              variant="destructive"
              tabIndex={vanished ? -1 : 0}
              aria-hidden={vanished}
              onClick={(event) => event.preventDefault()}
              className={cn(
                'w-full transition-opacity duration-150 motion-reduce:transition-none',
                vanished && 'pointer-events-none opacity-0',
              )}
              {...handlers}
            >
              Salir
            </Button>
            {vanished && (
              <p
                role="status"
                className="text-muted-foreground font-handwritten absolute inset-0 flex items-center justify-center text-2xl"
              >
                {HOME_DONT_RUN_MESSAGE}
              </p>
            )}
          </div>
        </div>
      </Card>
    </main>
  )
}
