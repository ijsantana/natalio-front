'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { Loader2, MapPin } from 'lucide-react'
import { useEffect, useRef, useState, type Dispatch, type ReactNode } from 'react'
import { useForm } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { TRIP_ADD_LABEL, TRIP_DESCRIPTION_MAX, TRIP_NAME_MAX } from '@/constants/trips'
import { useCreateTrip } from '@/hooks/trips/use-create-trip'
import { usePlaceSearch } from '@/hooks/trips/use-place-search'
import { extractErrorMessage } from '@/lib/api/fetchApi'
import {
  PUBLICATION_PHOTO_ACCEPT,
  validatePublicationPhoto,
} from '@/lib/publications/publication-rules'
import { createTripFormSchema, type CreateTripFormValues } from '@/lib/trips/trip-utils'
import type { PlaceSuggestion } from '@/types/trip.types'

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string
  label: string
  error?: string | null
  children: ReactNode
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="text-destructive text-sm">
          {error}
        </p>
      )}
    </div>
  )
}

function PlaceSearch({ onSelect }: { onSelect: Dispatch<PlaceSuggestion> }) {
  const [text, setText] = useState('')
  const { active, places, isSearching, error } = usePlaceSearch(text)

  return (
    <div className="flex flex-col gap-2">
      <Field id="trip-search" label="Buscar lugar">
        <Input
          id="trip-search"
          value={text}
          onChange={(event) => setText(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter') event.preventDefault()
          }}
          placeholder="Ej.: Split"
          autoComplete="off"
        />
      </Field>
      <div aria-live="polite" className="text-muted-foreground text-sm empty:hidden">
        {isSearching && 'Buscando…'}
        {!isSearching && error && 'No se pudo buscar el lugar. Probá de nuevo.'}
        {active && !isSearching && !error && places.length === 0 && 'No encontramos ese lugar.'}
      </div>
      {places.length > 0 && (
        <ul className="flex max-h-56 flex-col overflow-y-auto rounded-md border">
          {places.map((place) => (
            <li key={place.id} className="border-b last:border-b-0">
              <Button
                type="button"
                variant="ghost"
                onClick={() => onSelect(place)}
                className="h-auto w-full justify-start rounded-none py-2 text-left whitespace-normal"
              >
                <MapPin />
                <span className="flex min-w-0 flex-col">
                  <span>{place.name}</span>
                  <span className="text-muted-foreground text-xs font-normal">{place.detail}</span>
                </span>
              </Button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

/** Vive dentro del contenido del modal: al cerrarse se desmonta y se limpia. */
function CreateTripForm({
  create,
  onClose,
}: {
  create: ReturnType<typeof useCreateTrip>
  onClose: () => void
}) {
  const [place, setPlace] = useState<PlaceSuggestion | null>(null)
  const [image, setImage] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [imageError, setImageError] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<CreateTripFormValues>({
    resolver: zodResolver(createTripFormSchema),
    defaultValues: { name: '', region: '', date: '', description: '' },
  })

  useEffect(() => {
    if (!image) return
    const url = URL.createObjectURL(image)
    setPreview(url)
    return () => {
      URL.revokeObjectURL(url)
      setPreview(null)
    }
  }, [image])

  const selectPlace = (next: PlaceSuggestion) => {
    setPlace(next)
    setValue('name', next.name, { shouldValidate: true })
    setValue('region', next.region, { shouldValidate: true })
  }

  const pickImage = (file: File | undefined) => {
    if (!file) return
    const invalid = validatePublicationPhoto(file)
    setImageError(invalid)
    setImage(invalid ? null : file)
    if (inputRef.current) inputRef.current.value = ''
  }

  const onSubmit = handleSubmit((values) => {
    if (!place) return
    create.mutate({ ...values, lat: place.lat, lng: place.lng, image }, { onSuccess: onClose })
  })

  return (
    <form onSubmit={(event) => void onSubmit(event)} noValidate className="flex flex-col gap-4">
      {place ? (
        <>
          <Button
            type="button"
            variant="link"
            className="h-auto self-start px-0 py-0"
            disabled={create.isPending}
            onClick={() => setPlace(null)}
          >
            Buscar otro lugar
          </Button>
          <div className="grid gap-3 sm:grid-cols-2">
            <Field id="trip-name" label="Nombre" error={errors.name?.message}>
              <Input
                id="trip-name"
                maxLength={TRIP_NAME_MAX}
                aria-invalid={errors.name ? true : undefined}
                aria-describedby={errors.name ? 'trip-name-error' : undefined}
                {...register('name')}
              />
            </Field>
            <Field id="trip-region" label="Región" error={errors.region?.message}>
              <Input
                id="trip-region"
                maxLength={TRIP_NAME_MAX}
                aria-invalid={errors.region ? true : undefined}
                aria-describedby={errors.region ? 'trip-region-error' : undefined}
                {...register('region')}
              />
            </Field>
          </div>
          <Field id="trip-date" label="Fecha" error={errors.date?.message}>
            <Input
              id="trip-date"
              type="date"
              aria-invalid={errors.date ? true : undefined}
              aria-describedby={errors.date ? 'trip-date-error' : undefined}
              {...register('date')}
            />
          </Field>
          <div className="flex flex-col gap-1.5">
            <p className="text-sm font-medium">Imagen (opcional)</p>
            <div className="flex gap-2">
              <Button
                type="button"
                variant="outline"
                className="flex-1"
                disabled={create.isPending}
                onClick={() => inputRef.current?.click()}
              >
                {image ? 'Cambiar imagen' : 'Cargar imagen'}
              </Button>
              {image && (
                <Button
                  type="button"
                  variant="ghost"
                  disabled={create.isPending}
                  onClick={() => setImage(null)}
                >
                  Quitar
                </Button>
              )}
            </div>
            <input
              ref={inputRef}
              type="file"
              accept={PUBLICATION_PHOTO_ACCEPT}
              className="hidden"
              onChange={(event) => pickImage(event.target.files?.[0])}
            />
            {imageError && (
              <p role="alert" className="text-destructive text-sm">
                {imageError}
              </p>
            )}
            {preview && (
              // eslint-disable-next-line @next/next/no-img-element -- preview local blob
              <img
                src={preview}
                alt="Vista previa"
                className="max-h-48 w-full rounded-md object-contain"
              />
            )}
          </div>
          <Field
            id="trip-description"
            label="Descripción (opcional)"
            error={errors.description?.message}
          >
            <Textarea
              id="trip-description"
              rows={3}
              maxLength={TRIP_DESCRIPTION_MAX}
              {...register('description')}
            />
          </Field>
        </>
      ) : (
        <PlaceSearch onSelect={selectPlace} />
      )}

      {create.error && (
        <p role="alert" className="text-destructive text-sm">
          {extractErrorMessage(create.error)}
        </p>
      )}

      <DialogFooter>
        <Button type="button" variant="outline" disabled={create.isPending} onClick={onClose}>
          Cancelar
        </Button>
        <Button type="submit" disabled={!place || create.isPending}>
          {create.isPending && <Loader2 className="animate-spin" />}
          Guardar
        </Button>
      </DialogFooter>
    </form>
  )
}

export function CreateTripDialog({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: Dispatch<boolean>
}) {
  const create = useCreateTrip()

  const close = () => {
    create.reset()
    onOpenChange(false)
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (!next && !create.isPending) close()
      }}
    >
      <DialogContent
        aria-describedby={undefined}
        data-slot="create-trip-dialog"
        className="max-h-[90dvh] overflow-y-auto overscroll-contain sm:max-w-lg"
      >
        <DialogHeader>
          <DialogTitle>{TRIP_ADD_LABEL}</DialogTitle>
        </DialogHeader>
        <CreateTripForm create={create} onClose={close} />
      </DialogContent>
    </Dialog>
  )
}
