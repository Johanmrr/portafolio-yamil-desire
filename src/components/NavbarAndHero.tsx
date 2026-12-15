import { ArrowDownRight, Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { ALL_PIECES, BRAND_CASES, MARQUEE_ITEMS_PRIMARY, NAV_LINKS, PROFILE, TOOLS } from '../data/portfolioData'
import { BrandMark } from './BrandMark'
import { MarqueeRibbon } from './MarqueeRibbon'
import { ThemeToggle } from './ThemeToggle'

interface NavbarAndHeroProps {
  onToggleTheme: () => void
}

export function NavbarAndHero({ onToggleTheme }: NavbarAndHeroProps) {
  const [activeSection, setActiveSection] = useState('')
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const heroShapesRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!canHover || reducedMotion) return

    const onMove = (event: PointerEvent) => {
      const layer = heroShapesRef.current
      if (!layer) return
      const nx = (event.clientX / window.innerWidth - 0.5) * 2
      const ny = (event.clientY / window.innerHeight - 0.5) * 2
      layer.style.transform = `translate3d(${nx * -10}px, ${ny * -8}px, 0)`
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY
      setScrolled(y > 48)
      if (y < 220) {
        setActiveSection('')
      }
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const sections = NAV_LINKS.map((link) => document.getElementById(link.id)).filter(
      (el): el is HTMLElement => el !== null
    )

    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting)
        if (visible) {
          setActiveSection(visible.target.id)
        }
      },
      { rootMargin: '-35% 0px -55% 0px' }
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <header id="inicio" className="snap-section relative flex flex-col overflow-x-clip lg:min-h-[100dvh]">
      <nav
        aria-label="Navegación principal"
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-canvas/92 backdrop-blur-md border-b border-hairline shadow-sm py-3'
            : 'bg-canvas/95 lg:bg-transparent border-b border-hairline lg:border-none py-3.5 lg:py-0'
        }`}
      >
        <div className="mx-auto flex w-full items-center justify-between lg:grid lg:grid-cols-[62%_38%] lg:items-stretch">
          <div className="flex items-center justify-between lg:justify-start w-full lg:w-auto px-5 sm:px-8 lg:px-10 xl:px-14 lg:py-4">
            <a
              href="#inicio"
              className="group inline-flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-coral"
              aria-label="Inicio — Yamil Desire Avila"
            >
              <BrandMark className="h-10 w-10 transition-transform duration-300 group-hover:scale-105" />
              <span className="font-serif text-base font-semibold tracking-tight text-ink lg:hidden">
                {PROFILE.shortName}
              </span>
            </a>

            <div className="hidden lg:flex items-center gap-8 xl:gap-11 ml-10 xl:ml-14">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id
                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    className={`relative py-2 text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors ${
                      isActive ? 'text-coral' : 'text-ink hover:text-coral'
                    }`}
                  >
                    <span
                      className={`absolute top-0 left-0 right-0 h-[2px] bg-coral transition-transform duration-300 origin-left ${
                        isActive ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                    {link.label}
                  </a>
                )
              })}
            </div>

            <div className="flex items-center gap-2.5 lg:hidden">
              <ThemeToggle onToggle={onToggleTheme} />
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-nav-menu"
                aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-hairline bg-surface-elevated text-ink cursor-pointer"
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          <div className="hidden lg:flex items-center justify-end gap-4 px-8 xl:px-12 lg:py-4">
            <ThemeToggle onToggle={onToggleTheme} inverted={!scrolled} />
            <a
              href="#contacto"
              className={`btn-organic inline-flex items-center justify-center border px-7 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] ${
                scrolled
                  ? 'border-coral bg-coral text-white hover:bg-coral-strong'
                  : 'border-white/80 text-white hover:bg-white hover:text-coral'
              }`}
            >
              Hablemos
            </a>
          </div>
        </div>

        {mobileMenuOpen && (
          <div
            id="mobile-nav-menu"
            className="lg:hidden border-t border-hairline bg-canvas px-6 py-5 shadow-lg"
          >
            <div className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`py-2 text-xs font-semibold uppercase tracking-[0.18em] transition-colors ${
                    activeSection === link.id ? 'text-coral' : 'text-ink hover:text-coral'
                  }`}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contacto"
                onClick={() => setMobileMenuOpen(false)}
                className="btn-organic mt-2 inline-flex items-center justify-center bg-coral px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white"
              >
                Hablemos
              </a>
            </div>
          </div>
        )}
      </nav>

      <section className="grid flex-1 lg:grid-cols-[62%_38%] pt-18 lg:pt-0">
        <div className="relative flex flex-col justify-center bg-canvas px-6 sm:px-10 lg:px-10 xl:px-16 pt-6 pb-9 lg:pt-18 lg:pb-6">
          <div className="mx-auto grid w-full max-w-5xl grid-cols-1 md:grid-cols-[200px_1fr] xl:grid-cols-[225px_1fr] items-center gap-5 md:gap-4">
            <div className="order-2 md:order-1 z-10 text-center md:text-left">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-ink">
                Perfil Creativo
              </p>
              <div className="mx-auto md:mx-0 mt-2 mb-3.5 h-px w-20 bg-ink/40" />
              <p className="text-sm font-medium text-ink-soft">{PROFILE.name}</p>
              <h2 className="mt-1 font-serif text-[1.75rem] xl:text-[2.1rem] leading-[1.14] font-medium text-ink">
                Diseño Gráfico
                <br />
                &amp; Ilustración
              </h2>
              <p className="mt-2 text-xs text-ink-faint">Multimedia · ITLA</p>
              <a
                href="#portafolio"
                className="group mt-4 inline-flex items-center gap-1.5 border-b border-coral/70 pb-1 text-sm font-medium text-coral transition-colors hover:border-coral hover:text-coral-strong"
              >
                Explorar
                <ArrowDownRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
            </div>

            <div className="order-1 md:order-2 relative mx-auto flex w-full max-w-[280px] sm:max-w-[350px] lg:max-w-[min(470px,56dvh)] xl:max-w-[min(520px,60dvh)] items-center justify-center">
              <div className="relative aspect-[1/1.04] w-full">
                <div
                  ref={heroShapesRef}
                  className="pointer-events-none absolute inset-0 transition-transform duration-300 ease-out will-change-transform"
                  aria-hidden="true"
                >
                  <div className="absolute left-[1%] top-[23%] h-[15%] w-[24%] rounded-t-full bg-coral" />
                  <div className="absolute left-[13%] top-[40.5%] h-[8.5%] w-[15%] rounded-b-full bg-coral" />
                  <div className="absolute right-[2%] top-[14%] h-[9%] w-[9%] rounded-full bg-coral" />
                  <div className="absolute right-[4%] top-[17%] h-[71%] w-[71%] rounded-full bg-coral shadow-sm" />
                  <div className="dot-grid absolute right-[-1%] top-[42%] h-[28%] w-[26%] opacity-80" />
                  <svg
                    viewBox="0 0 360 360"
                    fill="none"
                    className="absolute inset-0 h-full w-full"
                  >
                    <path
                      d="M 22 184 A 152 152 0 0 0 218 332"
                      stroke="var(--color-coral)"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
                <div className="relative z-10 flex h-full w-full items-center justify-center p-[11%]">
                  <div className="relative aspect-square w-[84%] overflow-hidden rounded-full ring-[8px] ring-canvas shadow-[0_22px_50px_rgba(0,0,0,0.16)]">
                    <img
                      src={PROFILE.portrait}
                      alt="Retrato de Yamil Desire Avila"
                      width={900}
                      height={900}
                      fetchPriority="high"
                      className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-[1.03]"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="relative flex flex-col justify-center bg-coral-panel px-7 sm:px-12 lg:px-10 xl:px-14 2xl:px-18 py-11 lg:pt-20 lg:pb-8 text-white">
          <div className="mx-auto w-full max-w-lg text-center lg:mx-0 lg:text-left">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/95">
              Portafolio Creativo
            </span>
            <h1 className="mt-4 font-serif text-[clamp(1.9rem,3.3vw,3.15rem)] leading-[1.12] font-semibold tracking-tight text-white">
              {PROFILE.heroHeadline}
            </h1>
            <p className="mt-4 text-sm sm:text-[15px] xl:text-base leading-relaxed text-white/90">
              {PROFILE.heroSubtitle}
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <a
                href="#portafolio"
                className="btn-organic inline-flex items-center justify-center bg-white px-8 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-coral shadow-[0_14px_30px_rgba(0,0,0,0.14)] hover:bg-white/95"
              >
                Ver Portafolio
              </a>
              <a
                href={PROFILE.contact.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-2 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-white/90 underline underline-offset-8 decoration-white/50 transition-colors hover:text-white hover:decoration-white"
              >
                WhatsApp directo
              </a>
            </div>
            <div className="mt-7 grid grid-cols-3 gap-4 border-t border-white/25 pt-5">
              <div>
                <p className="font-serif text-2xl font-semibold text-white">{ALL_PIECES.length}</p>
                <p className="mt-0.5 text-[11px] uppercase tracking-[0.12em] text-white/80">
                  Piezas 4:5
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl font-semibold text-white">{BRAND_CASES.length}</p>
                <p className="mt-0.5 text-[11px] uppercase tracking-[0.12em] text-white/80">
                  Marcas
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl font-semibold text-white">{TOOLS.length}</p>
                <p className="mt-0.5 text-[11px] uppercase tracking-[0.12em] text-white/80">
                  Herramientas
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <MarqueeRibbon items={MARQUEE_ITEMS_PRIMARY} tone="dark" />
    </header>
  )
}
