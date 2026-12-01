import { QueryClient } from '@tanstack/react-query'
import { HttpError } from '../shared/api/HttpError.js'

export function createQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 60_000,
        retry: (failureCount, error) =>
          failureCount < 2 &&
          error instanceof HttpError &&
          (error.status === 0 || error.status >= 500),
      },
    },
  })
}
