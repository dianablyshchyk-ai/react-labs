import { redirect } from 'react-router'
import { getUser } from '../shared/auth/session.js'
import { safeRedirect } from '../shared/utils/safeRedirect.js'


export function requireUser({ request }) {
  if (!getUser()) {
    const url = new URL(request.url)
    const params = new URLSearchParams({
      redirectTo: url.pathname + url.search,
    })
    throw redirect(`/login?${params}`)
  }
}

export function guestOnly({ request }) {
  if (getUser()) {
    const url = new URL(request.url)
    const redirectTo = url.searchParams.get('redirectTo')
    throw redirect(safeRedirect(redirectTo))
  }
}