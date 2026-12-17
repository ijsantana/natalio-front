'use client'

import { useRef, useState } from 'react'
import { ConfirmForgiveDialog } from '@/components/screens/confirm-forgive-dialog'
import { Button } from '@/components/ui/button'
import { FINAL_CONGRATS_MESSAGE, FINAL_PROMPT_MESSAGE } from '@/constants/messages'
import { useEvasiveButton } from '@/hooks/flow/use-evasive-button'

export function ForgiveScreen() {
  const containerRef = useRef<HTMLDivElement>(null)
  const messageRef = useRef<HTMLDivElement>(null)
  const yesRef = useRef<HTMLButtonElement>(null)
  const noRef = useRef<HTMLButtonElement>(null)
  const [avoidRefs] = useState(() => [yesRef, messageRef])
  const [confirmOpen, setConfirmOpen] = useState(false)

  const { position, handlers } = useEvasiveButton({ containerRef, buttonRef: noRef, avoidRefs })

  return (
    <main className="flex flex-1 flex-col p-6">
      <div
        ref={containerRef}
        className="relative flex flex-1 flex-col items-center justify-center gap-6"
      >
        <div ref={messageRef} className="flex max-w-2xl flex-col items-center gap-4 text-center">
          <h1 className="font-handwritten text-5xl font-bold text-balance sm:text-6xl">
            {FINAL_CONGRATS_MESSAGE}
          </h1>
          <p className="text-muted-foreground font-handwritten text-2xl text-balance">
            {FINAL_PROMPT_MESSAGE}
          </p>
        </div>

        <Button ref={yesRef} onClick={() => setConfirmOpen(true)}>
          Sí
        </Button>

        {/* Nunca hace nada: se reubica al acercarse y su clic no tiene efecto. */}
        <Button
          ref={noRef}
          type="button"
          variant="outline"
          onClick={(event) => event.preventDefault()}
          style={{
            position: 'absolute',
            left: position?.x ?? 0,
            top: position?.y ?? 0,
            visibility: position ? 'visible' : 'hidden',
          }}
          className="transition-[left,top] duration-200 motion-reduce:transition-none"
          {...handlers}
        >
          No
        </Button>
      </div>

      <ConfirmForgiveDialog open={confirmOpen} />
    </main>
  )
}
