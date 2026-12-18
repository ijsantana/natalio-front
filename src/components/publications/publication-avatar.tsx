import { authorLabel } from '@/lib/publications/publication-rules'

/** Inicial en círculo (estilo cabecera de Instagram). */
export function PublicationAvatar({
  author,
}: {
  author: { displayName: string | null; email: string } | null
}) {
  const label = authorLabel(author)
  const initial = (label.trim().charAt(0) || '?').toUpperCase()

  return (
    <span
      aria-hidden
      className="bg-muted text-foreground ring-border flex size-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold ring-1"
    >
      {initial}
    </span>
  )
}
