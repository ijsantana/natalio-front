'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { Loader2 } from 'lucide-react'
import { useEffect, type Dispatch } from 'react'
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
import { useCreateBooking } from '@/hooks/bookings/use-create-booking'
import { extractErrorMessage } from '@/lib/api/fetchApi'
import {
  CONDITIONS_MAX_LENGTH,
  createPlanFormSchema,
  PLACE_MAX_LENGTH,
  toCreateBookingBody,
  type CreatePlanFormValues,
} from '@/lib/bookings/booking-form'

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string
  label: string
  error?: string
  children: React.ReactNode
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

/** Modal "Nuevo plan": fecha y hora (hora de Buenos Aires), lugar y condiciones. */
export function CreatePlanDialog({
  open,
  onOpenChange,
  defaultDate,
  onCreated,
}: {
  open: boolean
  onOpenChange: Dispatch<boolean>
  /** `yyyy-MM-dd` preseleccionado (día elegido en el calendario). */
  defaultDate: string | null
  /** Recibe el día del plan creado (`yyyy-MM-dd`) para mostrarlo en el calendario. */
  onCreated: Dispatch<string>
}) {
  const create = useCreateBooking()
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreatePlanFormValues>({
    resolver: zodResolver(createPlanFormSchema),
    defaultValues: { date: defaultDate ?? '', time: '', place: '', conditions: '' },
  })

  // Cada apertura arranca limpia y con el día actualmente elegido.
  useEffect(() => {
    if (open) {
      reset({ date: defaultDate ?? '', time: '', place: '', conditions: '' })
      create.reset()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- solo al abrir
  }, [open])

  const onSubmit = handleSubmit(async (values) => {
    try {
      await create.mutateAsync(toCreateBookingBody(values))
      onCreated(values.date)
      onOpenChange(false)
    } catch {
      // El error queda en create.error y se muestra abajo.
    }
  })

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent aria-describedby={undefined} data-slot="create-plan-dialog">
        <DialogHeader>
          <DialogTitle>Nuevo plan</DialogTitle>
        </DialogHeader>
        <form onSubmit={(event) => void onSubmit(event)} noValidate className="flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-3">
            <Field id="plan-date" label="Fecha" error={errors.date?.message}>
              <Input
                id="plan-date"
                type="date"
                aria-invalid={errors.date ? true : undefined}
                aria-describedby={errors.date ? 'plan-date-error' : undefined}
                {...register('date')}
              />
            </Field>
            <Field id="plan-time" label="Hora" error={errors.time?.message}>
              <Input
                id="plan-time"
                type="time"
                aria-invalid={errors.time ? true : undefined}
                aria-describedby={errors.time ? 'plan-time-error' : undefined}
                {...register('time')}
              />
            </Field>
          </div>
          <Field id="plan-place" label="Lugar" error={errors.place?.message}>
            <Input
              id="plan-place"
              maxLength={PLACE_MAX_LENGTH}
              autoComplete="off"
              aria-invalid={errors.place ? true : undefined}
              aria-describedby={errors.place ? 'plan-place-error' : undefined}
              {...register('place')}
            />
          </Field>
          <Field
            id="plan-conditions"
            label="Condiciones (opcional)"
            error={errors.conditions?.message}
          >
            <Textarea
              id="plan-conditions"
              maxLength={CONDITIONS_MAX_LENGTH}
              aria-invalid={errors.conditions ? true : undefined}
              aria-describedby={errors.conditions ? 'plan-conditions-error' : undefined}
              {...register('conditions')}
            />
          </Field>

          {create.error && (
            <p role="alert" className="text-destructive text-sm">
              {extractErrorMessage(create.error)}
            </p>
          )}

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              disabled={create.isPending}
              onClick={() => onOpenChange(false)}
            >
              Cancelar
            </Button>
            <Button type="submit" disabled={create.isPending}>
              {create.isPending && <Loader2 className="animate-spin" />}
              Crear plan
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
