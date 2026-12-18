export const publicationsKeys = {
  all: ['publications'] as const,
  feed: () => [...publicationsKeys.all, 'feed'] as const,
}
