import { useCallback, useEffect } from 'react'

type Scheme = 'light' | 'dark'

const STORAGE_KEY = 'color-scheme'

function getStoredScheme(): Scheme {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'dark' ? 'dark' : 'light'
  } catch {
    return 'light'
  }
}

function applyMetaScheme(scheme: Scheme) {
  const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]')
  if (meta) {
    meta.content = scheme
  }
  document.documentElement.style.colorScheme = scheme
}

export function useTheme() {
  useEffect(() => {
    applyMetaScheme(getStoredScheme())

    const handleStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY) {
        applyMetaScheme(event.newValue === 'dark' ? 'dark' : 'light')
      }
    }

    window.addEventListener('storage', handleStorage)
    return () => window.removeEventListener('storage', handleStorage)
  }, [])

  const toggleTheme = useCallback(() => {
    const current = getStoredScheme()
    const target: Scheme = current === 'dark' ? 'light' : 'dark'

    try {
      if (target === 'light') {
        localStorage.removeItem(STORAGE_KEY)
      } else {
        localStorage.setItem(STORAGE_KEY, 'dark')
      }
    } catch {
      applyMetaScheme(target)
      return
    }
    applyMetaScheme(target)
  }, [])

  return { toggleTheme }
}
