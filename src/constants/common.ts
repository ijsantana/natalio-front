import { keepPreviousData } from '@tanstack/react-query'

function getErrorStatus(error: unknown): number | undefined {
  if (
    typeof error === 'object' &&
    error !== null &&
    'status' in error &&
    typeof (error as { status: unknown }).status === 'number'
  ) {
    return (error as { status: number }).status
  }
  return undefined
}

export const COMMON_QUERY_OPTIONS = {
  placeholderData: keepPreviousData,
  staleTime: 5 * 60 * 1000,
  gcTime: 15 * 60 * 1000,
  refetchOnWindowFocus: false,
  retry: (failureCount: number, error: unknown) => {
    const status = getErrorStatus(error)
    return (status ?? 500) >= 500 && failureCount < 2
  },
} as const
