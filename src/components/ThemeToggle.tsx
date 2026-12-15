import { Moon, Sun } from 'lucide-react'

interface ThemeToggleProps {
  onToggle: () => void
  inverted?: boolean
}

export function ThemeToggle({ onToggle, inverted = false }: ThemeToggleProps) {
  const styles = inverted
    ? 'border-white/55 text-white hover:bg-white/15 focus-visible:outline-white'
    : 'border-hairline text-ink hover:border-coral hover:text-coral bg-surface-elevated/80 focus-visible:outline-coral'

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label="Cambiar modo claro u oscuro"
      title="Cambiar tema"
      className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 ${styles}`}
    >
      <span className="theme-icon-light items-center justify-center">
        <Sun className="h-4 w-4" aria-hidden="true" />
        <span className="sr-only">Cambiar a modo claro</span>
      </span>
      <span className="theme-icon-dark items-center justify-center">
        <Moon className="h-4 w-4" aria-hidden="true" />
        <span className="sr-only">Cambiar a modo oscuro</span>
      </span>
    </button>
  )
}
