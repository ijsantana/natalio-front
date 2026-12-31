'use client'

import { format } from 'date-fns'
import { es } from 'date-fns/locale'
import { Check, Plus, Trash2, X } from 'lucide-react'
import { useMemo, useState, type Dispatch } from 'react'
import { DayPicker } from 'react-day-picker'
import { es as pickerEs } from 'react-day-picker/locale'
import 'react-day-picker/style.css'
import { CreatePlanDialog } from '@/components/calendar/create-plan-dialog'
import { ConfirmDeleteDialog } from '@/components/shared/confirm-delete-dialog'
import { Button } from '@/components/ui/button'
import { Card, CardTitle } from '@/components/ui/card'
import { useBookings } from '@/hooks/bookings/use-bookings'
import { useDeleteBooking } from '@/hooks/bookings/use-delete-booking'
import { useUpdateBookingStatus } from '@/hooks/bookings/use-update-booking-status'
import { useCurrentUser } from '@/hooks/users/use-current-user'
import { extractErrorMessage } from '@/lib/api/fetchApi'
import {
  bookingTime,
  calendarDayKey,
  dateFromKey,
  groupByDay,
  monthOfKey,
} from '@/lib/bookings/booking-utils'
import { cn } from '@/lib/utils'
import type { Booking, BookingStatus } from '@/types/booking.types'

const STATUS_LABEL: Record<BookingStatus, string> = {
  pending: 'Pendiente',
  accepted: 'Aceptado',
  declined: 'Rechazado',
}

const STATUS_STYLE: Record<BookingStatus, string> = {
  pending: 'bg-amber-100 text-amber-900',
  accepted: 'bg-green-100 text-green-900',
  declined: 'bg-muted text-muted-foreground',
}

function PlanItem({
  booking,
  canDelete,
  updating,
  onStatus,
  onDelete,
}: {
  booking: Booking
  canDelete: boolean
  updating: boolean
  onStatus: Dispatch<{ id: number; status: BookingStatus }>
  onDelete: Dispatch<Booking>
}) {
  return (
    <li data-slot="plan-item" className="bg-background flex flex-col gap-2 rounded-lg border p-3">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="font-medium break-words">
            <time dateTime={booking.date}>{bookingTime(booking.date)}</time> · {booking.place}
          </p>
          {booking.conditions && (
            <p className="text-muted-foreground text-sm break-words whitespace-pre-wrap">
              {booking.conditions}
            </p>
          )}
          {booking.createdByName && (
            <p className="text-muted-foreground text-xs">Propuesto por {booking.createdByName}</p>
          )}
        </div>
        <span
          data-status={booking.status}
          className={cn(
            'shrink-0 rounded-full px-2 py-0.5 text-xs font-medium',
            STATUS_STYLE[booking.status],
          )}
        >
          {STATUS_LABEL[booking.status]}
        </span>
      </div>
      <div className="flex flex-wrap gap-2">
        {booking.status !== 'accepted' && (
          <Button
            type="button"
            size="sm"
            variant="success"
            disabled={updating}
            onClick={() => onStatus({ id: booking.id, status: 'accepted' })}
          >
            <Check />
            Aceptar
          </Button>
        )}
        {booking.status !== 'declined' && (
          <Button
            type="button"
            size="sm"
            variant="outline"
            disabled={updating}
            onClick={() => onStatus({ id: booking.id, status: 'declined' })}
          >
            <X />
            Rechazar
          </Button>
        )}
        {canDelete && (
          <Button
            type="button"
            size="sm"
            variant="ghost"
            aria-label={`Eliminar plan en ${booking.place}`}
            onClick={() => onDelete(booking)}
          >
            <Trash2 />
          </Button>
        )}
      </div>
    </li>
  )
}

/** Calendario de planes: días con plan resaltados, detalle del día y modal "Nuevo plan". */
export function CalendarSection() {
  const { user, isAdmin } = useCurrentUser()
  const [month, setMonth] = useState(() => new Date())
  const [selected, setSelected] = useState<Date | undefined>(undefined)
  const [createOpen, setCreateOpen] = useState(false)
  const [toDelete, setToDelete] = useState<Booking | null>(null)

  const { data: bookings, isLoading, error } = useBookings(month)
  const updateStatus = useUpdateBookingStatus()
  const remove = useDeleteBooking()

  const byDay = useMemo(() => groupByDay(bookings ?? []), [bookings])
  const selectedKey = selected ? calendarDayKey(selected) : null
  const dayPlans = selectedKey ? (byDay.get(selectedKey) ?? []) : []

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

  const handleCreated = (dateKey: string) => {
    setMonth(monthOfKey(dateKey))
    setSelected(dateFromKey(dateKey))
  }

  return (
    <Card role="region" data-slot="calendar" aria-label="Calendario y planes">
      <div className="flex items-center justify-between gap-2">
        <CardTitle>Agenda de Natalia:</CardTitle>
        <Button type="button" size="sm" onClick={() => setCreateOpen(true)}>
          <Plus />
          Nuevo plan
        </Button>
      </div>

      <DayPicker
        mode="single"
        locale={pickerEs}
        showOutsideDays={false}
        month={month}
        onMonthChange={setMonth}
        selected={selected}
        onSelect={setSelected}
        modifiers={{ hasPlan: (day) => byDay.has(calendarDayKey(day)) }}
        modifiersClassNames={{ hasPlan: 'nat-has-plan' }}
        className="nat-calendar mx-auto w-full"
      />

      {isLoading && <p className="text-muted-foreground text-sm">Cargando planes…</p>}
      {error !== null && (
        <p role="alert" className="text-destructive text-sm">
          {extractErrorMessage(error)}
        </p>
      )}
      {updateStatus.error && (
        <p role="alert" className="text-destructive text-sm">
          {extractErrorMessage(updateStatus.error)}
        </p>
      )}

      <section data-slot="day-plans" aria-live="polite" className="flex flex-col gap-2">
        {selected ? (
          <>
            <h3 className="text-sm font-semibold first-letter:uppercase">
              {format(selected, "EEEE d 'de' MMMM", { locale: es })}
            </h3>
            {dayPlans.length === 0 ? (
              <p className="text-muted-foreground text-sm">No hay planes este día.</p>
            ) : (
              <ul className="flex flex-col gap-2">
                {dayPlans.map((booking) => (
                  <PlanItem
                    key={booking.id}
                    booking={booking}
                    canDelete={isAdmin || (user !== undefined && booking.createdBy === user.id)}
                    updating={updateStatus.isPending && updateStatus.variables.id === booking.id}
                    onStatus={(variables) => updateStatus.mutate(variables)}
                    onDelete={setToDelete}
                  />
                ))}
              </ul>
            )}
          </>
        ) : (
          <p className="text-muted-foreground text-sm">Elegí un día para ver sus planes.</p>
        )}
      </section>

      <CreatePlanDialog
        open={createOpen}
        onOpenChange={setCreateOpen}
        defaultDate={selectedKey}
        onCreated={handleCreated}
      />

      <ConfirmDeleteDialog
        open={toDelete !== null}
        title={`¿Eliminar el plan en “${toDelete?.place ?? ''}”?`}
        pending={remove.isPending}
        errorMessage={remove.error ? extractErrorMessage(remove.error) : null}
        onConfirm={() => void confirmDelete()}
        onCancel={closeDelete}
      />
    </Card>
  )
}
