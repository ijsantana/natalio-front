export const tripsKeys = {
  all: ['trips'] as const,
  list: () => [...tripsKeys.all, 'list'] as const,
}

/** Fuera de `tripsKeys.all`: crear o borrar un viaje no invalida búsquedas. */
export const placesKeys = {
  all: ['places'] as const,
  search: (query: string) => [...placesKeys.all, query] as const,
}
