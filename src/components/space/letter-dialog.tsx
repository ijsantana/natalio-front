'use client'

import type { Dispatch } from 'react'
import { HandwrittenMessage } from '@/components/space/handwritten-message'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { FINAL_MESSAGE, LETTER_DIALOG_TITLE } from '@/constants/messages'
import { useRecordLetterOpen } from '@/hooks/visits/use-record-letter-open'

/** Modal con la carta larga (`FINAL_MESSAGE`). */
export function LetterDialog({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: Dispatch<boolean>
}) {
  useRecordLetterOpen(open)

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        aria-describedby={undefined}
        data-slot="letter-dialog"
        className="flex max-h-[90dvh] max-w-lg flex-col gap-0 overflow-hidden p-0 sm:max-w-xl"
      >
        <DialogHeader className="border-b px-4 py-3">
          <DialogTitle>{LETTER_DIALOG_TITLE}</DialogTitle>
        </DialogHeader>
        <div className="min-h-0 flex-1 overflow-y-auto px-4 py-4">
          <HandwrittenMessage text={FINAL_MESSAGE} />
        </div>
        <DialogFooter className="border-t px-4 py-3">
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
            Cerrar
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
