import {
  Brush,
  ChevronLeft,
  ChevronRight,
  Expand,
  Grid2X2,
  LayoutList,
  Palette,
  Pause,
  Play,
} from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { ALL_PIECES, BRAND_CASES, PROFILE, type PortfolioPiece } from '../data/portfolioData'
import { CampaignPiecesGrid } from './CampaignPiecesGrid'
import { InstagramIcon } from './InstagramIcon'
import { InstagramMockup } from './InstagramMockup'
import { LightboxDialog } from './LightboxDialog'

type ViewMode = 'cases' | 'gallery'

export function PortfolioSection() {
  const [viewMode, setViewMode] = useState<ViewMode>('cases')
  const [activeCaseIndex, setActiveCaseIndex] = useState(0)
  const [activePieceByBrand, setActivePieceByBrand] = useState<Record<string, number>>({})
  const [galleryBrand, setGalleryBrand] = useState<string>('all')
  const [autoPlayEnabled, setAutoPlayEnabled] = useState(true)
  const [lightboxPieces, setLightboxPieces] = useState<PortfolioPiece[]>([])
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const galleryTrackRef = useRef<HTMLDivElement>(null)
  const isGalleryHoveredRef = useRef(false)
  const isGalleryTouchedRef = useRef(false)
  const isCasePausedRef = useRef(false)
  const caseTouchStartXRef = useRef<number | null>(null)
  const resumeTimerRef = useRef<number | null>(null)
  const activeCaseIndexRef = useRef(0)

  const filteredGalleryPieces = useMemo(
    () =>
      galleryBrand === 'all'
        ? ALL_PIECES
        : ALL_PIECES.filter((piece) => piece.brandId === galleryBrand),
    [galleryBrand]
  )

  const canInfiniteGallery = filteredGalleryPieces.length >= 3
  const renderedGalleryPieces = useMemo(
    () =>
      canInfiniteGallery
        ? [...filteredGalleryPieces, ...filteredGalleryPieces]
        : filteredGalleryPieces,
    [canInfiniteGallery, filteredGalleryPieces]
  )

  const scrollToCase = (index: number) => {
    const safeIndex = (index + BRAND_CASES.length) % BRAND_CASES.length
    setActiveCaseIndex(safeIndex)
    activeCaseIndexRef.current = safeIndex
  }

  const pauseGalleryTemporarily = (ms: number) => {
    isGalleryTouchedRef.current = true
    if (resumeTimerRef.current !== null) {
      window.clearTimeout(resumeTimerRef.current)
    }
    resumeTimerRef.current = window.setTimeout(() => {
      isGalleryTouchedRef.current = false
    }, ms)
  }

  const scrollGalleryBy = (direction: -1 | 1) => {
    const track = galleryTrackRef.current
    if (!track) return
    pauseGalleryTemporarily(1800)
    const halfWidth = track.scrollWidth / 2
    if (canInfiniteGallery && direction === -1 && track.scrollLeft <= 12) {
      track.scrollLeft = halfWidth
    }
    const distance = Math.max(track.clientWidth * 0.65, 310)
    track.scrollBy({ left: direction * distance, behavior: 'smooth' })
  }

  useEffect(() => {
    activeCaseIndexRef.current = activeCaseIndex
  }, [activeCaseIndex])

  useEffect(() => {
    if (viewMode === 'gallery' && galleryTrackRef.current) {
      galleryTrackRef.current.scrollLeft = 0
    }
  }, [galleryBrand, viewMode])

  useEffect(() => {
    return () => {
      if (resumeTimerRef.current !== null) {
        window.clearTimeout(resumeTimerRef.current)
      }
    }
  }, [])

  useEffect(() => {
    if (viewMode !== 'gallery' || !canInfiniteGallery || !autoPlayEnabled || lightboxIndex !== null) {
      return
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) return

    let frameId = 0
    let lastTime = performance.now()
    let subpixelCarry = 0

    const step = (now: number) => {
      const delta = Math.min(now - lastTime, 48)
      lastTime = now

      const track = galleryTrackRef.current
      if (track && !isGalleryHoveredRef.current && !isGalleryTouchedRef.current) {
        const halfWidth = track.scrollWidth / 2
        if (halfWidth > 0) {
          subpixelCarry += delta * 0.055
          const move = Math.floor(subpixelCarry)
          if (move >= 1) {
            subpixelCarry -= move
            track.scrollLeft += move
            if (track.scrollLeft >= halfWidth) {
              track.scrollLeft -= halfWidth
            }
          }
        }
      }

      frameId = window.requestAnimationFrame(step)
    }

    frameId = window.requestAnimationFrame(step)
    return () => window.cancelAnimationFrame(frameId)
  }, [autoPlayEnabled, canInfiniteGallery, lightboxIndex, viewMode])

  useEffect(() => {
    if (viewMode !== 'cases' || !autoPlayEnabled || lightboxIndex !== null) {
      return
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) return

    const timerId = window.setInterval(() => {
      if (isCasePausedRef.current) return
      const next = (activeCaseIndexRef.current + 1) % BRAND_CASES.length
      setActiveCaseIndex(next)
      activeCaseIndexRef.current = next
    }, 6500)

    return () => window.clearInterval(timerId)
  }, [autoPlayEnabled, lightboxIndex, viewMode])

  const handleCaseTouchStart = (event: React.TouchEvent) => {
    isCasePausedRef.current = true
    if ((event.target as HTMLElement).closest('[data-pieces-strip]')) {
      caseTouchStartXRef.current = null
      return
    }
    caseTouchStartXRef.current = event.touches[0]?.clientX ?? null
  }

  const handleCaseTouchEnd = (event: React.TouchEvent) => {
    const startX = caseTouchStartXRef.current
    caseTouchStartXRef.current = null
    if (startX !== null) {
      const endX = event.changedTouches[0]?.clientX ?? startX
      const delta = endX - startX
      if (Math.abs(delta) > 55) {
        scrollToCase(delta < 0 ? activeCaseIndex + 1 : activeCaseIndex - 1)
      }
    }
    window.setTimeout(() => {
      isCasePausedRef.current = false
    }, 3500)
  }

  const handleGalleryManualScroll = () => {
    if (!canInfiniteGallery) return
    const track = galleryTrackRef.current
    if (!track) return
    const halfWidth = track.scrollWidth / 2
    if (halfWidth > 0 && track.scrollLeft >= halfWidth) {
      track.scrollLeft -= halfWidth
    }
  }

  const setBrandPieceIndex = (brandId: string, index: number) => {
    setActivePieceByBrand((prev) =>
      prev[brandId] === index ? prev : { ...prev, [brandId]: index }
    )
  }

  const openLightbox = (pieces: PortfolioPiece[], index: number) => {
    setLightboxPieces(pieces)
    setLightboxIndex(index)
  }

  return (
    <section id="portafolio" className="snap-section scroll-mt-18 bg-canvas py-6 sm:py-8 lg:py-8">
      <div className="mx-auto w-full max-w-[1440px] 2xl:max-w-[1560px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div data-reveal="" className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-coral">
              Portafolio Seleccionado
            </p>
            <h2 className="mt-0.5 font-serif text-2xl sm:text-3xl leading-[1.12] font-semibold text-ink">
              Campañas y contenido visual 4:5
            </h2>
          </div>

          <div
            role="group"
            aria-label="Modo de visualización del portafolio"
            className="inline-flex self-start rounded-full border border-hairline bg-surface p-1"
          >
            <button
              type="button"
              onClick={() => setViewMode('cases')}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                viewMode === 'cases'
                  ? 'bg-coral text-white shadow-xs'
                  : 'text-ink-soft hover:text-ink'
              }`}
            >
              <LayoutList className="h-3.5 w-3.5" aria-hidden="true" />
              Casos de estudio
            </button>
            <button
              type="button"
              onClick={() => setViewMode('gallery')}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                viewMode === 'gallery'
                  ? 'bg-coral text-white shadow-xs'
                  : 'text-ink-soft hover:text-ink'
              }`}
            >
              <Grid2X2 className="h-3.5 w-3.5" aria-hidden="true" />
              Galería 4:5
            </button>
          </div>
        </div>

        <div className="mt-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div className="flex flex-wrap gap-2">
            {viewMode === 'gallery' && (
              <button
                type="button"
                onClick={() => setGalleryBrand('all')}
                className={`rounded-full border px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                  galleryBrand === 'all'
                    ? 'border-coral bg-coral text-white'
                    : 'border-hairline bg-surface text-ink-soft hover:border-coral/50 hover:text-ink'
                }`}
              >
                Todas ({ALL_PIECES.length})
              </button>
            )}
            {BRAND_CASES.map((brand, idx) => {
              const isSelected =
                viewMode === 'cases' ? activeCaseIndex === idx : galleryBrand === brand.id
              return (
                <button
                  key={brand.id}
                  type="button"
                  onClick={() =>
                    viewMode === 'cases' ? scrollToCase(idx) : setGalleryBrand(brand.id)
                  }
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                    isSelected
                      ? 'border-coral bg-coral text-white'
                      : 'border-hairline bg-surface text-ink-soft hover:border-coral/50 hover:text-ink'
                  }`}
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{
                      backgroundColor: isSelected ? '#FFFFFF' : brand.accent,
                    }}
                    aria-hidden="true"
                  />
                  {brand.name} ({brand.pieces.length})
                </button>
              )
            })}
          </div>

          <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
            {viewMode === 'cases' && (
              <span className="whitespace-nowrap shrink-0 text-xs font-semibold tracking-[0.14em] text-ink-faint mr-1">
                0{activeCaseIndex + 1} / 0{BRAND_CASES.length}
              </span>
            )}
            <button
              type="button"
              onClick={() => setAutoPlayEnabled((prev) => !prev)}
              aria-label={autoPlayEnabled ? 'Pausar desplazamiento automático' : 'Reanudar desplazamiento automático'}
              title={autoPlayEnabled ? 'Pausar automático' : 'Reanudar automático'}
              className={`inline-flex h-10 items-center gap-1.5 rounded-full border px-3.5 text-xs font-semibold transition-colors cursor-pointer ${
                autoPlayEnabled
                  ? 'border-coral/40 bg-coral-soft text-coral hover:border-coral'
                  : 'border-hairline bg-surface-elevated text-ink-soft hover:border-coral hover:text-coral'
              }`}
            >
              {autoPlayEnabled ? (
                <>
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden md:inline">Auto</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden md:inline">Pausado</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() =>
                viewMode === 'cases' ? scrollToCase(activeCaseIndex - 1) : scrollGalleryBy(-1)
              }
              aria-label={viewMode === 'cases' ? 'Caso anterior' : 'Desplazar galería a la izquierda'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-hairline bg-surface-elevated text-ink transition-colors hover:border-coral hover:text-coral cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() =>
                viewMode === 'cases' ? scrollToCase(activeCaseIndex + 1) : scrollGalleryBy(1)
              }
              aria-label={viewMode === 'cases' ? 'Caso siguiente' : 'Desplazar galería a la derecha'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-hairline bg-surface-elevated text-ink transition-colors hover:border-coral hover:text-coral cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {viewMode === 'cases' ? (
          <div
            className="mt-3.5"
            onMouseEnter={() => {
              isCasePausedRef.current = true
            }}
            onMouseLeave={() => {
              isCasePausedRef.current = false
            }}
            onTouchStart={handleCaseTouchStart}
            onTouchEnd={handleCaseTouchEnd}
            onFocusCapture={() => {
              isCasePausedRef.current = true
            }}
            onBlurCapture={() => {
              isCasePausedRef.current = false
            }}
          >
            <div className="relative">
              <button
                type="button"
                onClick={() => scrollToCase(activeCaseIndex - 1)}
                aria-label="Proyecto anterior"
                className="hidden sm:inline-flex absolute left-2 lg:-left-5 top-1/2 -translate-y-1/2 z-20 h-11 w-11 items-center justify-center rounded-full border border-hairline bg-canvas/95 text-ink shadow-lg backdrop-blur-xs transition-all hover:scale-105 hover:border-coral hover:bg-coral hover:text-white cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollToCase(activeCaseIndex + 1)}
                aria-label="Proyecto siguiente"
                className="hidden sm:inline-flex absolute right-2 lg:-right-5 top-1/2 -translate-y-1/2 z-20 h-11 w-11 items-center justify-center rounded-full border border-hairline bg-canvas/95 text-ink shadow-lg backdrop-blur-xs transition-all hover:scale-105 hover:border-coral hover:bg-coral hover:text-white cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>

              <div className="overflow-hidden rounded-[2rem] border border-hairline bg-surface">
              <div
                className="flex transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
                style={{ transform: `translate3d(-${activeCaseIndex * 100}%, 0, 0)` }}
              >
                {BRAND_CASES.map((brand, brandIndex) => (
                  <article
                    key={brand.id}
                    className="min-w-full w-full shrink-0 p-4 sm:p-5 lg:p-5"
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 lg:gap-5 pb-3.5 border-b border-hairline">
                      <div className="lg:col-span-4">
                        <div className="flex items-center gap-2">
                          <span
                            className="inline-block h-2.5 w-2.5 rounded-full"
                            style={{ backgroundColor: brand.accent }}
                            aria-hidden="true"
                          />
                          <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-ink-faint">
                            Caso 0{brandIndex + 1} · {brand.category}
                          </span>
                        </div>
                        <h3 className="mt-1 font-serif text-2xl sm:text-[1.75rem] font-semibold text-ink leading-tight">
                          {brand.name}
                        </h3>
                        <p className="mt-0.5 text-xs font-medium text-coral">
                          {brand.tagline}
                        </p>
                      </div>

                      <div className="lg:col-span-8 space-y-2">
                        <p className="text-[13px] sm:text-sm font-medium leading-snug text-ink">
                          {brand.brief}
                        </p>
                        <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                          {brand.strategyPoints.map((point, pointIdx) => (
                            <li
                              key={point}
                              className="rounded-xl border border-hairline bg-surface-elevated px-3 py-2 text-[11px] sm:text-xs leading-snug text-ink"
                            >
                              <span
                                className="mb-0.5 inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em]"
                                style={{ color: brand.accent }}
                              >
                                <span
                                  className="h-1.5 w-1.5 rounded-full"
                                  style={{ backgroundColor: brand.accent }}
                                  aria-hidden="true"
                                />
                                Clave 0{pointIdx + 1}
                              </span>
                              <p className="text-ink-soft font-normal">{point}</p>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-4 grid grid-cols-1 xl:grid-cols-[1fr_255px] gap-5 lg:gap-6 items-center">
                      <CampaignPiecesGrid
                        brand={brand}
                        activeIndex={activePieceByBrand[brand.id] ?? 0}
                        onSelectPiece={(pieceIdx) => setBrandPieceIndex(brand.id, pieceIdx)}
                        onOpenLightbox={openLightbox}
                      />

                      <div className="flex flex-col items-center">
                        <p className="mb-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-ink-faint">
                          Vista previa en Instagram
                        </p>
                        <InstagramMockup
                          brand={brand}
                          activeIndex={activePieceByBrand[brand.id] ?? 0}
                          onChangeIndex={(pieceIdx) => setBrandPieceIndex(brand.id, pieceIdx)}
                          onOpenLightbox={openLightbox}
                        />
                      </div>
                    </div>
                  </article>
                ))}
              </div>
              </div>
            </div>

            <div className="mt-3.5 flex items-center justify-center gap-2">
              {BRAND_CASES.map((brand, idx) => (
                <button
                  key={brand.id}
                  type="button"
                  onClick={() => scrollToCase(idx)}
                  aria-label={`Ver caso ${brand.name}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    activeCaseIndex === idx ? 'w-10 bg-coral' : 'w-2.5 bg-hairline hover:bg-coral/45'
                  }`}
                />
              ))}
            </div>
          </div>
        ) : (
          <div
            className="mt-5"
            onMouseEnter={() => {
              isGalleryHoveredRef.current = true
            }}
            onMouseLeave={() => {
              isGalleryHoveredRef.current = false
            }}
            onTouchStart={() => {
              isGalleryTouchedRef.current = true
              if (resumeTimerRef.current !== null) {
                window.clearTimeout(resumeTimerRef.current)
              }
            }}
            onTouchEnd={() => {
              pauseGalleryTemporarily(2600)
            }}
            onFocusCapture={() => {
              isGalleryHoveredRef.current = true
            }}
            onBlurCapture={() => {
              isGalleryHoveredRef.current = false
            }}
          >
            <div className="relative">
              <button
                type="button"
                onClick={() => scrollGalleryBy(-1)}
                aria-label="Desplazar galería a la izquierda"
                className="hidden sm:inline-flex absolute left-2 lg:-left-5 top-1/2 -translate-y-1/2 z-20 h-11 w-11 items-center justify-center rounded-full border border-hairline bg-canvas/95 text-ink shadow-lg backdrop-blur-xs transition-all hover:scale-105 hover:border-coral hover:bg-coral hover:text-white cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollGalleryBy(1)}
                aria-label="Desplazar galería a la derecha"
                className="hidden sm:inline-flex absolute right-2 lg:-right-5 top-1/2 -translate-y-1/2 z-20 h-11 w-11 items-center justify-center rounded-full border border-hairline bg-canvas/95 text-ink shadow-lg backdrop-blur-xs transition-all hover:scale-105 hover:border-coral hover:bg-coral hover:text-white cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>

              <div
                ref={galleryTrackRef}
                onScroll={handleGalleryManualScroll}
                className="no-scrollbar flex overflow-x-auto gap-5 pb-4"
              >
              {renderedGalleryPieces.map((piece, idx) => {
                const realIdx = idx % filteredGalleryPieces.length
                return (
                  <button
                    key={`${piece.id}-${idx}`}
                    type="button"
                    onClick={() => openLightbox(filteredGalleryPieces, realIdx)}
                    className="group w-[78vw] sm:w-[290px] lg:w-[320px] xl:w-[340px] shrink-0 overflow-hidden rounded-3xl border border-hairline bg-surface text-left transition-all duration-300 hover:-translate-y-1 hover:border-coral/50 hover:shadow-xl cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral"
                  >
                    <div className="relative aspect-[4/5] w-full overflow-hidden bg-surface-elevated">
                      <img
                        src={piece.image}
                        alt={`${piece.brandName} — ${piece.title}`}
                        width={1080}
                        height={1350}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <span className="absolute right-3.5 top-3.5 inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/55 text-white opacity-0 backdrop-blur-xs transition-opacity group-hover:opacity-100">
                        <Expand className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>
                    <div className="p-5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-coral">
                          {piece.brandName}
                        </span>
                        <span className="text-[11px] text-ink-faint">
                          {piece.slideLabel ?? '4:5'}
                        </span>
                      </div>
                      <h3 className="mt-1.5 font-serif text-lg font-semibold text-ink leading-snug">
                        {piece.title}
                      </h3>
                      <p className="mt-1 text-xs text-ink-soft">{piece.subtitle}</p>
                    </div>
                  </button>
                )
              })}
              </div>
            </div>
            <p className="mt-1 text-right text-xs text-ink-faint">
              Mostrando {filteredGalleryPieces.length}{' '}
              {filteredGalleryPieces.length === 1 ? 'pieza' : 'piezas'} · Pasa el mouse o toca para pausar y abrir
            </p>
          </div>
        )}

        <div data-reveal="" className="mt-12 rounded-3xl border border-dashed border-coral/45 bg-coral-soft/60 p-7 sm:p-9">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start gap-4 max-w-2xl">
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-coral text-white">
                <Palette className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-coral">
                  <Brush className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Ilustración Digital &amp; Reels en expansión</span>
                </div>
                <h3 className="mt-1.5 font-serif text-2xl font-semibold text-ink">
                  ¿Quieres ver más ilustraciones en Procreate o piezas en movimiento?
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  Esta galería crece constantemente con nuevas ilustraciones digitales, identidades visuales y videos cortos editados en CapCut. Puedes seguir mi trabajo reciente directamente en Instagram.
                </p>
              </div>
            </div>

            <a
              href={PROFILE.contact.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-organic inline-flex shrink-0 items-center justify-center gap-2 bg-coral px-7 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-white hover:bg-coral-strong"
            >
              <InstagramIcon className="h-4 w-4" />
              {PROFILE.contact.instagramHandle}
            </a>
          </div>
        </div>
      </div>

      <LightboxDialog
        pieces={lightboxPieces}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </section>
  )
}
