'use client'
import { useEffect } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { useAuth } from '@/components/AuthProvider'

// Pages that need an account. Everything else is open: calculations, Panchang, Match, Learn, etc.
// AI interpretation is enforced server-side (401 for guests, usage limits for free users).
const PROTECTED_PATHS: string[] = []

export function RouteGuard({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth()
  const router = useRouter()
  const pathname = usePathname()
  const isProtected = PROTECTED_PATHS.includes(pathname)

  useEffect(() => {
    if (loading) return
    if (!user && isProtected) {
      router.replace('/login?redirect=' + encodeURIComponent(pathname))
    }
  }, [user, loading, isProtected, pathname, router])

  if (loading && isProtected) return (
    <div className="min-h-screen bg-deepblue-950 flex items-center justify-center">
      <div className="text-saffron-400 text-sm animate-pulse">Loading…</div>
    </div>
  )

  return <>{children}</>
}
