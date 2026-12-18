'use client'

import { Heart } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function LikeButton({
  liked,
  disabled,
  onToggle,
  label,
  size = 'md',
}: {
  liked: boolean
  disabled?: boolean
  onToggle: () => void
  label: string
  size?: 'sm' | 'md'
}) {
  return (
    <Button
      type="button"
      size="icon"
      variant="ghost"
      aria-label={label}
      aria-pressed={liked}
      disabled={disabled}
      onClick={onToggle}
      className={cn('shrink-0 rounded-full', size === 'sm' ? 'size-8' : 'size-10')}
    >
      <Heart
        className={cn(
          size === 'sm' ? 'size-4' : 'size-6',
          'transition-colors',
          liked ? 'fill-red-500 text-red-500' : 'text-foreground',
        )}
      />
    </Button>
  )
}
