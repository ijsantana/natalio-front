'use client'

import { useHealth } from '@/hooks/health/use-health'

export function WorkerStatus() {
  const { data, isLoading, isError } = useHealth()

  if (isLoading) return <p className="text-muted-foreground text-sm">Conectando con el Worker…</p>
  if (isError || !data) return <p className="text-destructive text-sm">Worker no disponible</p>

  return <p className="text-sm text-green-600">Worker OK ({data.service})</p>
}
