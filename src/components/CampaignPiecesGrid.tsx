import { ChevronLeft, ChevronRight, Expand } from 'lucide-react'
import { useRef } from 'react'
import type { BrandCase, PortfolioPiece } from '../data/portfolioData'

interface CampaignPiecesGridProps {
  brand: BrandCase
  activeIndex: number
  onSelectPiece: (index: number) => void
  onOpenLightbox: (pieces: PortfolioPiece[], index: number) => void
}

export function CampaignPiecesGrid({
  brand,
  activeIndex,
  onSelectPiece,
  onOpenLightbox,
}: CampaignPiecesGridProps) {
  const touchStartX = useRef<number | null>(null)

  const total = brand.pieces.length
  const safeIndex = activeIndex < total ? activeIndex : 0

  const goPrev = () => {
    onSelectPiece(safeIndex === 0 ? total - 1 : safeIndex - 1)
  }

  const goNext = () => {
    onSelectPiece(safeIndex === total - 1 ? 0 : safeIndex + 1)
  }

  const handleTouchStart = (event: React.TouchEvent) => {
    touchStartX.current = event.touches[0]?.clientX ?? null
  }

  const handleTouchEnd = (event: React.TouchEvent) => {
    if (touchStartX.current === null || total <= 1) return
    const endX = event.changedTouches[0]?.clientX ?? touchStartX.current
    const delta = endX - touchStartX.current
    touchStartX.current = null
    if (Math.abs(delta) > 40) {
      if (delta < 0) goNext()
      else goPrev()
    }
  }

  return (
    <div className="min-w-0" data-pieces-strip="">
      <div className="flex items-center justify-between gap-2 mb-3">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-ink-faint">
          Piezas de la campaña ({total})
        </p>
        <button
          type="button"
          onClick={() => onOpenLightbox(brand.pieces, safeIndex)}
          className="inline-flex items-center gap-1.5 rounded-full border border-coral/35 bg-coral-soft px-3 py-1 text-[11px] font-semibold text-coral transition-colors hover:bg-coral hover:text-white cursor-pointer shrink-0"
        >
          <Expand className="h-3 w-3" aria-hidden="true" />
          Ampliar
        </button>
      </div>

      <div
        className="sm:hidden"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className="relative">
          <div className="overflow-hidden rounded-2xl border border-hairline bg-canvas shadow-xs">
            <div
              className="flex transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
              style={{ transform: `translate3d(-${safeIndex * 100}%, 0, 0)` }}
            >
              {brand.pieces.map((piece, pieceIdx) => (
                <button
                  key={piece.id}
                  type="button"
                  onClick={() => onOpenLightbox(brand.pieces, pieceIdx)}
                  className="w-full shrink-0 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-coral"
                >
                  <div className="relative aspect-[4/5] w-full overflow-hidden">
                    <img
                      src={piece.image}
                      alt={`${brand.name} — ${piece.title}`}
                      width={1080}
                      height={1350}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </button>
              ))}
            </div>
          </div>

          {total > 1 && (
            <>
              <button
                type="button"
                onClick={goPrev}
                aria-label="Pieza anterior"
                className="absolute left-2.5 top-1/2 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white shadow-md backdrop-blur-xs transition-colors active:scale-95 cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Pieza siguiente"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white shadow-md backdrop-blur-xs transition-colors active:scale-95 cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </>
          )}
        </div>

        <div className="mt-3 flex items-center justify-between gap-3">
          <p className="truncate text-xs font-medium text-ink">
            {brand.pieces[safeIndex]?.title}
          </p>
          {total > 1 && (
            <span className="text-[11px] font-semibold text-ink-faint shrink-0">
              {safeIndex + 1} / {total}
            </span>
          )}
        </div>

        {total > 1 && (
          <div className="mt-2.5 flex items-center justify-center gap-1.5">
            {brand.pieces.map((piece, idx) => (
              <button
                key={piece.id}
                type="button"
                onClick={() => onSelectPiece(idx)}
                aria-label={`Ver pieza ${idx + 1}: ${piece.title}`}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  idx === safeIndex ? 'w-6 bg-coral' : 'w-2 bg-hairline'
                }`}
              />
            ))}
          </div>
        )}
      </div>

      <div
        className={`hidden sm:grid gap-3 ${
          total === 1
            ? 'grid-cols-[235px_1fr] items-center gap-6'
            : total === 2
              ? 'grid-cols-2 max-w-[490px]'
              : total === 3
                ? 'grid-cols-3'
                : total === 4
                  ? 'grid-cols-2 lg:grid-cols-4'
                  : 'grid-cols-3 lg:grid-cols-6'
        }`}
      >
        {brand.pieces.map((piece, pieceIdx) => {
          const isSynced = total > 1 && pieceIdx === safeIndex
          return (
            <button
              key={piece.id}
              type="button"
              onMouseEnter={() => onSelectPiece(pieceIdx)}
              onFocus={() => onSelectPiece(pieceIdx)}
              onClick={() => onOpenLightbox(brand.pieces, pieceIdx)}
              className={`group relative overflow-hidden rounded-2xl border bg-canvas text-left shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-xl cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral ${
                isSynced
                  ? 'border-coral ring-2 ring-coral/35 -translate-y-0.5 shadow-md'
                  : 'border-hairline'
              }`}
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden">
                <img
                  src={piece.image}
                  alt={`${brand.name} — ${piece.title}`}
                  width={1080}
                  height={1350}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                {isSynced && (
                  <span
                    className="pointer-events-none absolute left-2 top-2 inline-flex items-center gap-1 rounded-full bg-coral px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.1em] text-white shadow-xs"
                    aria-hidden="true"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-white" />
                    En vista
                  </span>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex flex-col justify-between p-2.5">
                  <div className="flex justify-end">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-zinc-900">
                      <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                  <div>
                    {piece.slideLabel && (
                      <span className="inline-block rounded-full bg-coral px-2 py-0.5 text-[9px] font-semibold text-white">
                        {piece.slideLabel}
                      </span>
                    )}
                    <p className="mt-1 text-[11px] font-semibold text-white leading-snug line-clamp-2">
                      {piece.title}
                    </p>
                  </div>
                </div>
              </div>
            </button>
          )
        })}

        {total === 1 && brand.pieces[0] && (
          <div className="rounded-2xl border border-hairline bg-surface-elevated p-5 space-y-3">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em]" style={{ color: brand.accent }}>
              Detalle de la pieza
            </p>
            <h4 className="font-serif text-xl font-semibold text-ink">
              {brand.pieces[0].title}
            </h4>
            <p className="text-sm leading-relaxed text-ink-soft">
              {brand.pieces[0].objective}
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <span className="rounded-full border border-hairline bg-surface px-3 py-1 text-xs font-medium text-ink">
                {brand.pieces[0].format}
              </span>
              <span className="rounded-full border border-hairline bg-surface px-3 py-1 text-xs font-medium text-ink">
                {brand.location}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
