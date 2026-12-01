import { getToken } from '../auth/session.js'
import { HttpError } from './HttpError.js'

async function request(path, { method = 'GET', body, signal } = {}) {
  const headers = {
    Accept: 'application/json',
  }

  if (body !== undefined) {
    headers['Content-Type'] = 'application/json'
  }

  const token = getToken()
  if (token) {
    headers.Authorization = `Bearer ${token}`
  }

  let response
  try {
    response = await fetch(`/api${path}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal,
    })
  } catch (error) {
    if (signal?.aborted) throw error
    throw new HttpError(0, 'Сервер недоступний')
  }

  const contentType = response.headers.get('content-type') || ''
  const data = contentType.includes('application/json')
    ? await response.json()
    : null

  if (!response.ok) {
    throw new HttpError(
      response.status,
      data?.message || `Помилка ${response.status}`,
      data,
    )
  }

  return data
}

export const fetchClient = {
  get(path, { signal } = {}) {
    return request(path, { signal })
  },
  post(path, body, { signal } = {}) {
    return request(path, { method: 'POST', body, signal })
  },
}
