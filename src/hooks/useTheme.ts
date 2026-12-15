import { useCallback, useEffect } from 'react'

type Scheme = 'light' | 'dark'

const STORAGE_KEY = 'color-scheme'

function getSystemScheme(): Scheme {
  if (typeof window === 'undefined') return 'light'
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function getStoredScheme(): Scheme | null {
  try {
    const value = localStorage.getItem(STORAGE_KEY)
    return value === 'light' || value === 'dark' ? value : null
  } catch {
    return null
  }
}

function applyMetaScheme(scheme: Scheme | null) {
  const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]')
  if (meta) {
    meta.content = scheme ?? 'light dark'
  }
  document.documentElement.style.colorScheme = scheme ?? 'light dark'
}

export function useTheme() {
  useEffect(() => {
    applyMetaScheme(getStoredScheme())

    const handleStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY) {
        const next = event.newValue === 'light' || event.newValue === 'dark' ? event.newValue : null
        applyMetaScheme(next)
      }
    }

    window.addEventListener('storage', handleStorage)
    return () => window.removeEventListener('storage', handleStorage)
  }, [])

  const toggleTheme = useCallback(() => {
    const system = getSystemScheme()
    const current = getStoredScheme() ?? system
    const target: Scheme = current === 'dark' ? 'light' : 'dark'

    try {
      if (target === system) {
        localStorage.removeItem(STORAGE_KEY)
        applyMetaScheme(null)
      } else {
        localStorage.setItem(STORAGE_KEY, target)
        applyMetaScheme(target)
      }
    } catch {
      applyMetaScheme(target)
    }
  }, [])

  return { toggleTheme }
}
