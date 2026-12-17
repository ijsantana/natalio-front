'use client'

import { Star } from 'lucide-react'
import { type Dispatch } from 'react'
import { SURVEY_MAX_RATING } from '@/constants/survey'
import { cn } from '@/lib/utils'

/** Calificación de 1 a 5 estrellas (radiogroup accesible; tocar la misma estrella no la quita). */
export function StarRating({
  label,
  value,
  onChange,
  disabled,
}: {
  label: string
  value: number | undefined
  onChange: Dispatch<number>
  disabled?: boolean
}) {
  const stars = Array.from({ length: SURVEY_MAX_RATING }, (_, i) => i + 1)

  return (
    <div role="radiogroup" aria-label={label} data-slot="star-rating" className="flex gap-1">
      {stars.map((n) => {
        const filled = value !== undefined && n <= value
        return (
          <button
            key={n}
            type="button"
            role="radio"
            aria-checked={value === n}
            aria-label={`${n} de ${SURVEY_MAX_RATING}`}
            disabled={disabled}
            onClick={() => onChange(n)}
            className="focus-visible:ring-ring/50 rounded p-1 transition-transform outline-none focus-visible:ring-2 active:scale-90 disabled:opacity-50"
          >
            <Star
              className={cn(
                'size-7',
                filled ? 'fill-yellow-400 text-yellow-400' : 'text-muted-foreground',
              )}
            />
          </button>
        )
      })}
    </div>
  )
}
