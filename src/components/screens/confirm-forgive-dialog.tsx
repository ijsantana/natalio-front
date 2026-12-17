'use client'

import { useEffect, useRef, useState } from 'react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  CONFIRM_NO_HOVER_LABEL,
  CONFIRM_NO_LABEL,
  CONFIRM_TITLE,
  CONFIRM_YES_LABEL,
} from '@/constants/messages'
import { CONFIRM_DELAY_MS } from '@/constants/time'
import { useFlow } from '@/providers/flow-provider'

/**
 * Confirmación obligatoria: no se cierra con Esc ni clic fuera y no tiene botón de cerrar.
 * "Sí" confirma al primer clic. El "No" necesita dos: el primer clic solo lo transforma en
 * "Sí, obvio" (verde) y el segundo clic confirma. Tras confirmar hay una pausa de 1 s antes de
 * avanzar, para alcanzar a leer el estado del botón.
 */
export function ConfirmForgiveDialog({ open }: { open: boolean }) {
  const { completeStage } = useFlow()
  /** El primer clic en "No" lo transforma en "Sí, obvio" (queda así hasta confirmar). */
  const [noArmed, setNoArmed] = useState(false)
  const [confirmedWith, setConfirmedWith] = useState<'yes' | 'no' | null>(null)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(
    () => () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    },
    [],
  )

  const handleNoClick = () => {
    if (!noArmed) {
      setNoArmed(true)
      return
    }
    confirm('no')
  }

  const confirm = (button: 'yes' | 'no') => {
    if (confirmedWith) return
    setConfirmedWith(button)
    timerRef.current = setTimeout(() => completeStage('perdon'), CONFIRM_DELAY_MS)
  }

  const showNoActive = noArmed

  return (
    <Dialog open={open}>
      <DialogContent
        aria-describedby={undefined}
        onEscapeKeyDown={(event) => event.preventDefault()}
        onPointerDownOutside={(event) => event.preventDefault()}
        onInteractOutside={(event) => event.preventDefault()}
      >
        <DialogHeader>
          <DialogTitle>{CONFIRM_TITLE}</DialogTitle>
        </DialogHeader>
        <DialogFooter>
          <Button autoFocus onClick={() => confirm('yes')}>
            {CONFIRM_YES_LABEL}
          </Button>
          <Button
            variant={showNoActive ? 'success' : 'outline'}
            aria-label={showNoActive ? CONFIRM_NO_HOVER_LABEL : CONFIRM_NO_LABEL}
            onClick={handleNoClick}
            className="transition-colors motion-reduce:transition-none"
          >
            {showNoActive ? CONFIRM_NO_HOVER_LABEL : CONFIRM_NO_LABEL}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
