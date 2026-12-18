'use client'

import { useState, type RefObject } from 'react'
import { LikeButton } from '@/components/publications/like-button'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useCreateResponse } from '@/hooks/publications/use-create-response'
import { useToggleResponseLike } from '@/hooks/publications/use-toggle-response-like'
import { extractErrorMessage } from '@/lib/api/fetchApi'
import { formatPublicationDateTime } from '@/lib/chat/chat-utils'
import { authorLabel, validatePublicationMessage } from '@/lib/publications/publication-rules'
import type { PublicationResponse } from '@/types/publication.types'

export function PublicationResponses({
  publicationId,
  responses,
  commentInputRef,
}: {
  publicationId: number
  responses: PublicationResponse[]
  commentInputRef?: RefObject<HTMLInputElement | null>
}) {
  const create = useCreateResponse()
  const toggleLike = useToggleResponseLike()
  const [draft, setDraft] = useState('')
  const [localError, setLocalError] = useState<string | null>(null)

  const submit = () => {
    const invalid = validatePublicationMessage(draft)
    if (invalid) {
      setLocalError(invalid)
      return
    }
    setLocalError(null)
    create.mutate(
      { publicationId, message: draft.trim() },
      {
        onSuccess: () => setDraft(''),
      },
    )
  }

  return (
    <div data-slot="publication-responses" className="flex flex-col">
      {responses.length > 0 && (
        <ul className="flex flex-col gap-2 px-3 pb-2" aria-label="Respuestas">
          {responses.map((response) => {
            const name = authorLabel(response.author)
            return (
              <li key={response.id} className="flex items-start gap-2">
                <div className="min-w-0 flex-1 text-xs">
                  <p className="whitespace-pre-wrap">
                    <span className="font-semibold">{name}</span> {response.message}
                  </p>
                  <p className="text-muted-foreground mt-0.5 text-[11px]">
                    {formatPublicationDateTime(response.createdAt)}
                  </p>
                </div>
                <LikeButton
                  size="sm"
                  liked={response.liked}
                  disabled={toggleLike.isPending}
                  label={response.liked ? 'Quitar me gusta' : 'Me gusta'}
                  onToggle={() => toggleLike.mutate(response.id)}
                />
              </li>
            )
          })}
        </ul>
      )}

      <div className="border-border flex items-center gap-2 border-t px-3 py-2">
        <Input
          ref={commentInputRef}
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="Agregar un comentario…"
          aria-label="Nueva respuesta"
          disabled={create.isPending}
          className="h-9 border-0 bg-transparent px-0 shadow-none focus-visible:ring-0"
          onKeyDown={(event) => {
            if (event.key === 'Enter') {
              event.preventDefault()
              submit()
            }
          }}
        />
        <Button
          type="button"
          variant="ghost"
          size="sm"
          disabled={create.isPending || draft.trim().length === 0}
          onClick={submit}
          className="text-primary shrink-0 font-semibold"
        >
          Publicar
        </Button>
      </div>
      {(localError || create.error) && (
        <p role="alert" className="text-destructive px-3 pb-2 text-sm">
          {localError ?? extractErrorMessage(create.error)}
        </p>
      )}
    </div>
  )
}
