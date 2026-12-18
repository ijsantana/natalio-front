'use client'

import { Loader2 } from 'lucide-react'
import { useRef, useState, type Dispatch } from 'react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Textarea } from '@/components/ui/textarea'
import { useCreatePublication } from '@/hooks/publications/use-create-publication'
import { extractErrorMessage } from '@/lib/api/fetchApi'
import {
  PUBLICATION_PHOTO_ACCEPT,
  validatePublicationMessage,
  validatePublicationPhoto,
} from '@/lib/publications/publication-rules'

export function CreatePublicationDialog({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: Dispatch<boolean>
}) {
  const create = useCreatePublication()
  const inputRef = useRef<HTMLInputElement>(null)
  const [photo, setPhoto] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [message, setMessage] = useState('')
  const [progress, setProgress] = useState<number | null>(null)
  const [localError, setLocalError] = useState<string | null>(null)

  const reset = () => {
    setPhoto(null)
    setPreview(null)
    setMessage('')
    setProgress(null)
    setLocalError(null)
    create.reset()
    if (inputRef.current) inputRef.current.value = ''
  }

  const close = () => {
    if (create.isPending) return
    reset()
    onOpenChange(false)
  }

  const onPick = (file: File | undefined) => {
    if (!file) return
    const invalid = validatePublicationPhoto(file)
    if (invalid) {
      setLocalError(invalid)
      setPhoto(null)
      setPreview(null)
      return
    }
    setLocalError(null)
    setPhoto(file)
    setPreview(URL.createObjectURL(file))
  }

  const submit = () => {
    if (!photo) {
      setLocalError('Elegí una foto')
      return
    }
    const invalidMessage = validatePublicationMessage(message)
    if (invalidMessage) {
      setLocalError(invalidMessage)
      return
    }
    setLocalError(null)
    create.mutate(
      { photo, message: message.trim(), onProgress: setProgress },
      {
        onSuccess: () => {
          reset()
          onOpenChange(false)
        },
      },
    )
  }

  return (
    <Dialog open={open} onOpenChange={(next) => (next ? onOpenChange(true) : close())}>
      <DialogContent aria-describedby={undefined}>
        <DialogHeader>
          <DialogTitle>Nueva publicación</DialogTitle>
        </DialogHeader>

        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-2">
            <p className="text-sm font-medium">Foto</p>
            <Button
              type="button"
              variant="outline"
              onClick={() => inputRef.current?.click()}
              disabled={create.isPending}
            >
              {photo ? 'Cambiar foto' : 'Cargar foto'}
            </Button>
            <input
              ref={inputRef}
              type="file"
              accept={PUBLICATION_PHOTO_ACCEPT}
              className="hidden"
              onChange={(event) => onPick(event.target.files?.[0])}
            />
            {preview && (
              // eslint-disable-next-line @next/next/no-img-element -- preview local blob
              <img
                src={preview}
                alt="Vista previa"
                className="max-h-64 w-full rounded-md object-contain"
              />
            )}
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="publication-message" className="text-sm font-medium">
              Mensaje
            </label>
            <Textarea
              id="publication-message"
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Escribí un mensaje…"
              rows={3}
              disabled={create.isPending}
            />
          </div>

          {progress != null && (
            <progress value={progress} max={1} className="accent-primary h-2 w-full" />
          )}
          {(localError || create.error) && (
            <p role="alert" className="text-destructive text-sm">
              {localError ?? extractErrorMessage(create.error)}
            </p>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={close} disabled={create.isPending}>
            Cancelar
          </Button>
          <Button onClick={submit} disabled={create.isPending}>
            {create.isPending && <Loader2 className="animate-spin" />}
            Guardar
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
