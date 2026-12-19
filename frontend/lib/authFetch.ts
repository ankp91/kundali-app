import { auth } from '@/lib/firebase'

/** Headers object carrying the Firebase ID token (for axios and similar). */
export async function authHeaders(): Promise<Record<string, string>> {
  const token = (await auth.currentUser?.getIdToken()) ?? ''
  return token ? { Authorization: `Bearer ${token}` } : {}
}

/** Human-readable message for a failed gated AI call. */
export function gateMessage(status: number): string {
  if (status === 401) return 'Please sign in to use this feature.'
  if (status === 402) return 'You have used your free readings for this month. Upgrade on the Pricing page to continue.'
  return 'Something went wrong. Please try again.'
}

/** fetch() that attaches the signed-in user's Firebase ID token as a Bearer header. */
export async function authFetch(input: string, init: RequestInit = {}): Promise<Response> {
  const token = (await auth.currentUser?.getIdToken()) ?? ''
  const headers = new Headers(init.headers)
  if (token) headers.set('Authorization', `Bearer ${token}`)
  return fetch(input, { ...init, headers })
}
