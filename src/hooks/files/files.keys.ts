export const filesKeys = {
  all: ['files'] as const,
  gallery: () => [...filesKeys.all, 'gallery'] as const,
}
