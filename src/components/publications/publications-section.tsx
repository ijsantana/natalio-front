'use client'

import { Loader2, Plus } from 'lucide-react'
import { useState } from 'react'
import { CreatePublicationDialog } from '@/components/publications/create-publication-dialog'
import { PublicationCard } from '@/components/publications/publication-card'
import { Button } from '@/components/ui/button'
import { usePublications } from '@/hooks/publications/use-publications'
import { extractErrorMessage } from '@/lib/api/fetchApi'

/** Feed de publicaciones debajo de la galería en /espacio (estilo Instagram). */
export function PublicationsSection() {
  const feed = usePublications()
  const [createOpen, setCreateOpen] = useState(false)
  const items = feed.data?.pages.flatMap((page) => page.items) ?? []

  return (
    <section
      role="region"
      data-slot="publications"
      aria-label="Publicaciones"
      className="flex flex-col gap-4"
    >
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-lg font-semibold">Publicaciones:</h2>
        <Button type="button" size="sm" onClick={() => setCreateOpen(true)}>
          <Plus />
          Nueva publicación
        </Button>
      </div>

      {feed.isLoading && <p className="text-muted-foreground text-sm">Cargando…</p>}
      {feed.isError && (
        <p role="alert" className="text-destructive text-sm">
          {extractErrorMessage(feed.error)}
        </p>
      )}
      {!feed.isLoading && items.length === 0 && (
        <p className="text-muted-foreground text-sm">Todavía no hay publicaciones.</p>
      )}

      <div className="mx-auto flex w-full max-w-md flex-col gap-6">
        {items.map((publication) => (
          <PublicationCard key={publication.id} publication={publication} />
        ))}
      </div>

      {feed.hasNextPage && (
        <Button
          type="button"
          variant="outline"
          className="mx-auto"
          disabled={feed.isFetchingNextPage}
          onClick={() => void feed.fetchNextPage()}
        >
          {feed.isFetchingNextPage && <Loader2 className="animate-spin" />}
          Cargar más
        </Button>
      )}

      <CreatePublicationDialog open={createOpen} onOpenChange={setCreateOpen} />
    </section>
  )
}
