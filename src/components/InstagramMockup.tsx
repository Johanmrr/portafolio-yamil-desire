import { Bookmark, ChevronLeft, ChevronRight, Expand, Heart, MessageCircle, Send } from 'lucide-react'
import { useState } from 'react'
import type { BrandCase, PortfolioPiece } from '../data/portfolioData'

interface InstagramMockupProps {
  brand: BrandCase
  activeIndex: number
  onChangeIndex: (index: number) => void
  onOpenLightbox: (pieces: PortfolioPiece[], index: number) => void
}

export function InstagramMockup({
  brand,
  activeIndex,
  onChangeIndex,
  onOpenLightbox,
}: InstagramMockupProps) {
  const [liked, setLiked] = useState(false)
  const [saved, setSaved] = useState(false)

  const total = brand.pieces.length
  const slideIndex = activeIndex < total ? activeIndex : 0
  const current = brand.pieces[slideIndex] ?? brand.pieces[0]
  const baseLikes = Number.parseInt(brand.likes, 10) || 200
  const displayedLikes = liked ? baseLikes + 1 : baseLikes

  const goPrev = () => {
    onChangeIndex(slideIndex === 0 ? total - 1 : slideIndex - 1)
  }

  const goNext = () => {
    onChangeIndex(slideIndex === total - 1 ? 0 : slideIndex + 1)
  }

  return (
    <div className="mx-auto w-full max-w-[232px] xl:max-w-[242px] rounded-[1.8rem] border-[4px] border-zinc-900 dark:border-zinc-700 bg-surface-elevated p-1.5 shadow-[0_16px_40px_rgba(0,0,0,0.12)]">
      <div className="mx-auto mb-1.5 h-1 w-14 rounded-full bg-zinc-300 dark:bg-zinc-700" />

      <div className="overflow-hidden rounded-[1.3rem] border border-hairline bg-canvas">
        <div className="flex items-center justify-between px-2.5 py-1.5 border-b border-hairline">
          <div className="flex items-center gap-2 min-w-0">
            <span
              className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[9px] font-bold text-white"
              style={{ backgroundColor: brand.accent }}
            >
              {brand.name.slice(0, 2).toUpperCase()}
            </span>
            <div className="min-w-0">
              <p className="truncate text-[10px] font-bold text-ink leading-tight">{brand.handle}</p>
              <p className="truncate text-[9px] text-ink-faint leading-tight">{brand.location}</p>
            </div>
          </div>
          {total > 1 && (
            <span className="rounded-full bg-surface px-1.5 py-0.5 text-[9px] font-semibold text-ink-soft border border-hairline">
              {slideIndex + 1}/{total}
            </span>
          )}
        </div>

        <div className="relative aspect-[4/5] w-full bg-surface overflow-hidden group">
          <img
            key={current.id}
            src={current.image}
            alt={`${brand.name} — ${current.title}`}
            width={1080}
            height={1350}
            loading="lazy"
            className="mockup-slide-img h-full w-full object-cover"
          />

          <button
            type="button"
            onClick={() => onOpenLightbox(brand.pieces, slideIndex)}
            aria-label={`Ampliar ${current.title}`}
            className="absolute right-2.5 top-2.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-xs transition-opacity hover:bg-black/75 cursor-pointer"
          >
            <Expand className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          {total > 1 && (
            <>
              <button
                type="button"
                onClick={goPrev}
                aria-label="Slide anterior"
                className="absolute left-2 top-1/2 -translate-y-1/2 inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-xs transition-colors hover:bg-black/80 cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Slide siguiente"
                className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-xs transition-colors hover:bg-black/80 cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </>
          )}
        </div>

        <div className="px-2.5 py-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setLiked((prev) => !prev)}
                aria-label={liked ? 'Quitar me gusta' : 'Me gusta'}
                className="cursor-pointer transition-transform active:scale-90"
              >
                <Heart
                  className={`h-3.5 w-3.5 ${liked ? 'fill-coral text-coral' : 'text-ink'}`}
                  aria-hidden="true"
                />
              </button>
              <MessageCircle className="h-3.5 w-3.5 text-ink" aria-hidden="true" />
              <Send className="h-3.5 w-3.5 text-ink" aria-hidden="true" />
            </div>

            {total > 1 && (
              <div className="flex items-center gap-1">
                {brand.pieces.map((piece, idx) => (
                  <button
                    key={piece.id}
                    type="button"
                    onClick={() => onChangeIndex(idx)}
                    aria-label={`Ir al slide ${idx + 1}`}
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${
                      idx === slideIndex ? 'w-3 bg-coral' : 'w-1.5 bg-hairline'
                    }`}
                  />
                ))}
              </div>
            )}

            <button
              type="button"
              onClick={() => setSaved((prev) => !prev)}
              aria-label={saved ? 'Quitar de guardados' : 'Guardar publicación'}
              className="cursor-pointer transition-transform active:scale-90"
            >
              <Bookmark
                className={`h-3.5 w-3.5 ${saved ? 'fill-ink text-ink' : 'text-ink'}`}
                aria-hidden="true"
              />
            </button>
          </div>

          <p className="mt-1 text-[10px] font-bold text-ink">{displayedLikes} Me gusta</p>
          <p className="mt-0.5 text-[10px] leading-snug text-ink-soft line-clamp-2">
            <span className="font-bold text-ink">{brand.handle}</span> {brand.instagramCaption}
          </p>
        </div>
      </div>
    </div>
  )
}
