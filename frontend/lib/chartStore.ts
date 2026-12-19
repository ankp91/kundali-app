const SESSION_KEY = 'kundali'
const LOCAL_KEY = 'aadya:current-chart'

/** Current chart: sessionStorage first, then localStorage (survives closing the tab/app). */
export function loadChart(): Record<string, unknown> | null {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY) || localStorage.getItem(LOCAL_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function saveChart(chart: object) {
  const raw = JSON.stringify(chart)
  try { sessionStorage.setItem(SESSION_KEY, raw) } catch { /* ignore */ }
  try { localStorage.setItem(LOCAL_KEY, raw) } catch { /* ignore */ }
}
