import { chosenDay } from '../../routes/schedule/days.js'
import { fetchClient } from './fetchClient.js'
import { getTab } from './tabs.js'

export function inLoaderTab(loader) {
  return (args) => (getTab() === 'loader' ? loader(args) : null)
}

export function settle(promise) {
  return promise.then(
    (data) => ({ data }),
    (error) => ({ error }),
  )
}

export async function moviesLoader({ request }) {
  return {
    movies: await settle(
      fetchClient.get('/movies', { signal: request.signal }),
    ),
  }
}

export async function movieLoader({ params, request }) {
  const { movieId } = params
  const { signal } = request
  const [movie, sessions] = await Promise.all([
    settle(fetchClient.get(`/movies/${movieId}`, { signal })),
    settle(fetchClient.get(`/sessions?movieId=${movieId}`, { signal })),
  ])
  return { movie, sessions }
}

export async function scheduleLoader({ request }) {
  const day = chosenDay(new URL(request.url).searchParams)
  return {
    sessions: await settle(
      fetchClient.get(`/sessions?day=${day}`, { signal: request.signal }),
    ),
  }
}

export async function ticketsLoader({ request }) {
  return {
    tickets: await settle(
      fetchClient.get('/tickets', { signal: request.signal }),
    ),
  }
}

export async function bookingLoader({ params, request }) {
  return {
    session: await settle(
      fetchClient.get(`/sessions/${params.sessionId}`, {
        signal: request.signal,
      }),
    ),
  }
}

export async function bookingAction({ params, request }) {
  const { seats } = await request.json()
  return settle(
    fetchClient.post(
      '/bookings',
      { sessionId: params.sessionId, seats },
      { signal: request.signal },
    ),
  )
}
