'use client'

import { ChevronLeft, ChevronRight, Download, Loader2, Plus, Trash2 } from 'lucide-react'
import { useRef, useState, type Dispatch } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardTitle } from '@/components/ui/card'
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { useDeleteFile } from '@/hooks/files/use-delete-file'
import { useDownloadFile } from '@/hooks/files/use-download-file'
import { useFiles } from '@/hooks/files/use-files'
import { useUploadFile } from '@/hooks/files/use-upload-file'
import { useCurrentUser } from '@/hooks/users/use-current-user'
import { extractErrorMessage } from '@/lib/api/fetchApi'
import { GALLERY_ACCEPT, validateGalleryFile } from '@/lib/files/file-rules'
import type { GalleryFile } from '@/types/file.types'

interface UploadProgress {
  name: string
  fraction: number
}

function GalleryItem({
  file,
  canDelete,
  downloading,
  onDownload,
  onDelete,
}: {
  file: GalleryFile
  canDelete: boolean
  downloading: boolean
  onDownload: Dispatch<GalleryFile>
  onDelete: Dispatch<GalleryFile>
}) {
  return (
    <li
      data-slot="gallery-item"
      className="bg-muted relative aspect-[4/3] w-[85%] shrink-0 snap-center overflow-hidden rounded-lg sm:w-[60%]"
    >
      {file.type === 'photo' ? (
        // eslint-disable-next-line @next/next/no-img-element -- URLs de R2, sin optimizador de Next
        <img
          src={file.url}
          alt={file.name}
          loading="lazy"
          draggable={false}
          className="size-full object-contain"
        />
      ) : (
        <video
          src={file.url}
          controls
          playsInline
          preload="metadata"
          aria-label={file.name}
          className="size-full object-contain"
        />
      )}
      {/* En videos las acciones van arriba para no tapar los controles nativos. */}
      <div className="absolute top-2 right-2 flex gap-2">
        <Button
          type="button"
          size="icon"
          variant="secondary"
          aria-label={`Descargar ${file.name}`}
          disabled={downloading}
          onClick={() => onDownload(file)}
          className="shadow-md"
        >
          {downloading ? <Loader2 className="animate-spin" /> : <Download />}
        </Button>
        {canDelete && (
          <Button
            type="button"
            size="icon"
            variant="secondary"
            aria-label={`Eliminar ${file.name}`}
            onClick={() => onDelete(file)}
            className="shadow-md"
          >
            <Trash2 />
          </Button>
        )}
      </div>
    </li>
  )
}

/** Galería desplazable (scroll-snap) con subida múltiple, descarga y borrado (admin o dueño). */
export function GalleryCarousel() {
  const { user, isAdmin } = useCurrentUser()
  const { data: files, isLoading, error } = useFiles()
  const upload = useUploadFile()
  const remove = useDeleteFile()
  const download = useDownloadFile()

  const inputRef = useRef<HTMLInputElement>(null)
  const trackRef = useRef<HTMLUListElement>(null)
  const [uploading, setUploading] = useState<UploadProgress | null>(null)
  const [uploadErrors, setUploadErrors] = useState<string[]>([])
  const [toDelete, setToDelete] = useState<GalleryFile | null>(null)

  const handleSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(event.target.files ?? [])
    event.target.value = ''
    if (selected.length === 0) return

    const errors: string[] = []
    for (const file of selected) {
      const invalid = validateGalleryFile(file)
      if (invalid) {
        errors.push(invalid)
        continue
      }
      setUploading({ name: file.name, fraction: 0 })
      try {
        await upload.mutateAsync({
          file,
          onProgress: (fraction) => setUploading({ name: file.name, fraction }),
        })
      } catch (err) {
        errors.push(`"${file.name}": ${extractErrorMessage(err)}`)
      }
    }
    setUploading(null)
    setUploadErrors(errors)
  }

  const scrollByPage = (direction: 1 | -1) => {
    const track = trackRef.current
    if (track) track.scrollBy({ left: direction * track.clientWidth * 0.8, behavior: 'smooth' })
  }

  const confirmDelete = async () => {
    if (!toDelete) return
    try {
      await remove.mutateAsync(toDelete.id)
      setToDelete(null)
    } catch {
      // El error se muestra en el diálogo (remove.error).
    }
  }

  const closeDelete = () => {
    setToDelete(null)
    remove.reset()
  }

  const canDelete = (file: GalleryFile) =>
    isAdmin || (user !== undefined && file.uploadedBy === user.id)

  return (
    <Card role="region" data-slot="gallery" aria-label="Fotos y videos">
      <div className="flex items-center justify-between gap-2">
        <CardTitle>Recuerdos</CardTitle>
        <Button
          type="button"
          size="sm"
          disabled={uploading !== null}
          onClick={() => inputRef.current?.click()}
        >
          {uploading ? <Loader2 className="animate-spin" /> : <Plus />}
          Agregar
        </Button>
        <input
          ref={inputRef}
          type="file"
          multiple
          accept={GALLERY_ACCEPT}
          onChange={(event) => void handleSelect(event)}
          className="hidden"
          data-slot="gallery-input"
          aria-label="Elegir fotos o videos"
        />
      </div>

      {uploading && (
        <div role="status" className="flex flex-col gap-1 text-sm">
          <span className="truncate">
            Subiendo “{uploading.name}” — {Math.round(uploading.fraction * 100)}%
          </span>
          <progress value={uploading.fraction} max={1} className="accent-primary h-2 w-full" />
        </div>
      )}

      {uploadErrors.length > 0 && (
        <ul role="alert" className="text-destructive flex flex-col gap-1 text-sm">
          {uploadErrors.map((message) => (
            <li key={message}>{message}</li>
          ))}
        </ul>
      )}

      {download.error && (
        <p role="alert" className="text-destructive text-sm">
          {extractErrorMessage(download.error)}
        </p>
      )}

      {isLoading && <p className="text-muted-foreground text-sm">Cargando…</p>}
      {error !== null && (
        <p role="alert" className="text-destructive text-sm">
          {extractErrorMessage(error)}
        </p>
      )}
      {files?.length === 0 && (
        <p className="text-muted-foreground text-sm">Todavía no hay fotos ni videos.</p>
      )}

      {files && files.length > 0 && (
        <div className="relative">
          <ul
            ref={trackRef}
            data-slot="gallery-track"
            aria-label="Fotos y videos desplazables"
            className="flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth pb-2 motion-reduce:scroll-auto"
          >
            {files.map((file) => (
              <GalleryItem
                key={file.id}
                file={file}
                canDelete={canDelete(file)}
                downloading={download.isPending && download.variables.id === file.id}
                onDownload={(f) => download.mutate(f)}
                onDelete={setToDelete}
              />
            ))}
          </ul>
          <Button
            type="button"
            size="icon"
            variant="secondary"
            aria-label="Anterior"
            onClick={() => scrollByPage(-1)}
            className="absolute top-1/2 left-1 hidden -translate-y-1/2 rounded-full shadow-md sm:inline-flex"
          >
            <ChevronLeft />
          </Button>
          <Button
            type="button"
            size="icon"
            variant="secondary"
            aria-label="Siguiente"
            onClick={() => scrollByPage(1)}
            className="absolute top-1/2 right-1 hidden -translate-y-1/2 rounded-full shadow-md sm:inline-flex"
          >
            <ChevronRight />
          </Button>
        </div>
      )}

      <Dialog open={toDelete !== null} onOpenChange={(open) => !open && closeDelete()}>
        <DialogContent aria-describedby={undefined}>
          <DialogHeader>
            <DialogTitle>¿Eliminar “{toDelete?.name}”?</DialogTitle>
          </DialogHeader>
          {remove.error && (
            <p role="alert" className="text-destructive text-sm">
              {extractErrorMessage(remove.error)}
            </p>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={closeDelete} disabled={remove.isPending}>
              Cancelar
            </Button>
            <Button
              variant="destructive"
              onClick={() => void confirmDelete()}
              disabled={remove.isPending}
            >
              {remove.isPending && <Loader2 className="animate-spin" />}
              Eliminar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Card>
  )
}
