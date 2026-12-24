import { NextRequest } from 'next/server'

const BACKEND = process.env.BACKEND_URL || 'http://localhost:8000'

export async function POST(req: NextRequest) {
  const formData = await req.formData()
  const res = await fetch(`${BACKEND}/api/parse-chart`, {
    method: 'POST',
    // pass the visitor's IP so the backend rate-limits per person, not per Vercel server
    headers: { 'X-Client-IP': (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() },
    body: formData,
  })
  const data = await res.json()
  return Response.json(data, { status: res.status })
}
