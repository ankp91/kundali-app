'use client'
import { useEffect, useState, type Dispatch, type SetStateAction } from 'react'

/**
 * Stable per-chart cache key, so AI results survive navigation and reloads.
 * Returns null when there is no chart yet (hook then behaves like useState).
 */
export function cacheKey(chart: unknown, feature: string, lang?: string): string | null {
  if (!chart || typeof chart !== 'object') return null
  const c = chart as { name?: string; birth_info?: { date?: string; time?: string; place?: string } }
  const bi = c.birth_info || {}
  const fp = [c.name || '', bi.date || '', bi.time || '', bi.place || ''].join('|')
  if (!fp.replace(/\|/g, '')) return null
  return `aadya:v1:${fp}:${feature}${lang ? ':' + lang : ''}`
}

/** useState that mirrors its value to localStorage under `key` (no-op when key is null). */
export function usePersistedState<T>(key: string | null, initial: T): [T, Dispatch<SetStateAction<T>>] {
  const [value, setValue] = useState<T>(initial)
  const [loadedKey, setLoadedKey] = useState<string | null>(null)

  // Load stored value whenever the key changes
  useEffect(() => {
    if (!key) { setLoadedKey(null); return }
    try {
      const raw = localStorage.getItem(key)
      setValue(raw !== null ? (JSON.parse(raw) as T) : initial)
    } catch {
      setValue(initial)
    }
    setLoadedKey(key)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])

  // Save only after the stored value for this exact key has been loaded
  useEffect(() => {
    if (!key || loadedKey !== key) return
    try { localStorage.setItem(key, JSON.stringify(value)) } catch { /* quota full: ignore */ }
  }, [key, value, loadedKey])

  return [value, setValue]
}
