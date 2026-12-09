import { auth } from '@/lib/firebase'

/** fetch() that attaches the signed-in user's Firebase ID token as a Bearer header. */
export async function authFetch(input: string, init: RequestInit = {}): Promise<Response> {
  const token = (await auth.currentUser?.getIdToken()) ?? ''
  const headers = new Headers(init.headers)
  if (token) headers.set('Authorization', `Bearer ${token}`)
  return fetch(input, { ...init, headers })
}
