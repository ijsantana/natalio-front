'use client'

import { useQuery } from '@tanstack/react-query'
import { useEffect, useState } from 'react'
import { COMMON_QUERY_OPTIONS } from '@/constants/common'
import { PLACE_SEARCH_DEBOUNCE_MS, PLACE_SEARCH_MIN_LENGTH } from '@/constants/trips'
import { placesKeys } from '@/hooks/trips/trips.keys'
import { searchPlaces } from '@/lib/trips-api'

/** Busca lugares cuando el usuario deja de escribir. */
export function usePlaceSearch(text: string) {
  const trimmed = text.trim()
  const [query, setQuery] = useState('')

  useEffect(() => {
    const id = window.setTimeout(() => setQuery(trimmed), PLACE_SEARCH_DEBOUNCE_MS)
    return () => window.clearTimeout(id)
  }, [trimmed])

  const enabled = query.length >= PLACE_SEARCH_MIN_LENGTH
  const result = useQuery({
    queryKey: placesKeys.search(query),
    queryFn: ({ signal }) => searchPlaces(query, signal),
    enabled,
    ...COMMON_QUERY_OPTIONS,
    retry: false,
  })

  const active = trimmed.length >= PLACE_SEARCH_MIN_LENGTH
  return {
    active,
    places: active && enabled ? (result.data ?? []) : [],
    isSearching: active && (trimmed !== query || result.isFetching),
    error: active ? result.error : null,
  }
}
