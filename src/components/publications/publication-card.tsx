'use client'

import { MessageCircle } from 'lucide-react'
import { useRef } from 'react'
import { LikeButton } from '@/components/publications/like-button'
import { PublicationAvatar } from '@/components/publications/publication-avatar'
import { PublicationResponses } from '@/components/publications/publication-responses'
import { Button } from '@/components/ui/button'
import { useTogglePublicationLike } from '@/hooks/publications/use-toggle-publication-like'
import { formatPublicationDateTime } from '@/lib/chat/chat-utils'
import { authorLabel } from '@/lib/publications/publication-rules'
import type { Publication } from '@/types/publication.types'

export function PublicationCard({ publication }: { publication: Publication }) {
  const toggleLike = useTogglePublicationLike()
  const commentInputRef = useRef<HTMLInputElement>(null)
  const name = authorLabel(publication.author)

  return (
    <article
      data-slot="publication-card"
      className="border-border bg-card overflow-hidden rounded-lg border"
    >
      {/* Cabecera: avatar + usuario + fecha */}
      <header className="flex items-center gap-3 px-3 py-2.5">
        <PublicationAvatar author={publication.author} />
        <div className="min-w-0 flex-1 leading-tight">
          <p className="truncate text-sm font-semibold">{name}</p>
          <p className="text-muted-foreground text-xs">
            {formatPublicationDateTime(publication.createdAt)}
          </p>
        </div>
      </header>

      {/* Foto a ancho completo; doble toque = like (como Instagram) */}
      <button
        type="button"
        className="bg-muted relative block w-full cursor-pointer border-0 p-0"
        aria-label={publication.liked ? 'Quitar me gusta' : 'Me gusta'}
        disabled={toggleLike.isPending}
        onDoubleClick={() => {
          if (!publication.liked) toggleLike.mutate(publication.id)
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- URLs de R2 */}
        <img
          src={publication.photoUrl}
          alt=""
          loading="lazy"
          draggable={false}
          className="aspect-square w-full object-cover"
        />
      </button>

      {/* Acciones debajo de la foto */}
      <div className="flex items-center gap-1 px-1.5 pt-1">
        <LikeButton
          liked={publication.liked}
          disabled={toggleLike.isPending}
          label={publication.liked ? 'Quitar me gusta' : 'Me gusta'}
          onToggle={() => toggleLike.mutate(publication.id)}
        />
        <Button
          type="button"
          size="icon"
          variant="ghost"
          aria-label="Comentar"
          className="size-10 rounded-full"
          onClick={() => commentInputRef.current?.focus()}
        >
          <MessageCircle className="size-6" />
        </Button>
      </div>

      {/* Pie: usuario en negrita + mensaje */}
      <div className="px-3 pb-2 text-sm">
        <p className="whitespace-pre-wrap">
          <span className="font-semibold">{name}</span> {publication.message}
        </p>
      </div>

      <PublicationResponses
        publicationId={publication.id}
        responses={publication.responses}
        commentInputRef={commentInputRef}
      />
    </article>
  )
}
