import { useEffect, useRef } from 'react'
import { useFetcher, useLoaderData, useRevalidator } from 'react-router'

function useLoaderField(field) {
  const loaderData = useLoaderData()
  const { revalidate } = useRevalidator()
  const result = loaderData?.[field]

  return {
    data: result?.data,
    isPending: !result,
    isError: Boolean(result?.error),
    error: result?.error ?? null,
    refetch: revalidate,
  }
}

export function useMovies() {
  return useLoaderField('movies')
}

export function useMovie() {
  return useLoaderField('movie')
}

export function useMovieSessions() {
  return useLoaderField('sessions')
}

export function useDaySessions() {
  return useLoaderField('sessions')
}

export function useTickets() {
  return useLoaderField('tickets')
}

export function useBooking() {
  const session = useLoaderField('session')
  const book = useBookingAction()
  return { session, book }
}

function useBookingAction() {
  const fetcher = useFetcher()
  const callbacks = useRef(null)

  function mutate(seats, { onSuccess, onError } = {}) {
    callbacks.current = { onSuccess, onError }
    fetcher.submit({ seats }, { method: 'post', encType: 'application/json' })
  }

  useEffect(() => {
    if (fetcher.state !== 'idle' || callbacks.current === null) return
    const { onSuccess, onError } = callbacks.current
    callbacks.current = null
    const result = fetcher.data
    if (result?.error) onError?.(result.error)
    else if (result) onSuccess?.(result.data)
  }, [fetcher.state, fetcher.data])

  const error = fetcher.state === 'idle' ? (fetcher.data?.error ?? null) : null
  return {
    mutate,
    isPending: fetcher.state !== 'idle',
    isError: error !== null,
    error,
  }
}
