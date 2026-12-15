import { ChevronLeft, ChevronRight, Layers, Target, X } from 'lucide-react'
import { useCallback, useEffect, useRef } from 'react'
import type { PortfolioPiece } from '../data/portfolioData'

interface LightboxDialogProps {
  pieces: PortfolioPiece[]
  activeIndex: number | null
  onClose: () => void
  onChangeIndex: (index: number) => void
}

export function LightboxDialog({
  pieces,
  activeIndex,
  onClose,
  onChangeIndex,
}: LightboxDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const touchStartX = useRef<number | null>(null)

  const isOpen = activeIndex !== null && pieces.length > 0
  const currentPiece = isOpen ? pieces[activeIndex] ?? pieces[0] : null

  const goPrev = useCallback(() => {
    if (activeIndex === null || pieces.length <= 1) return
    onChangeIndex(activeIndex === 0 ? pieces.length - 1 : activeIndex - 1)
  }, [activeIndex, onChangeIndex, pieces.length])

  const goNext = useCallback(() => {
    if (activeIndex === null || pieces.length <= 1) return
    onChangeIndex(activeIndex === pieces.length - 1 ? 0 : activeIndex + 1)
  }, [activeIndex, onChangeIndex, pieces.length])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (isOpen && !dialog.open) {
      dialog.showModal()
    } else if (!isOpen && dialog.open) {
      dialog.close()
    }
  }, [isOpen])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    const handleClose = () => {
      dialog.returnValue = ''
      onClose()
    }

    dialog.addEventListener('close', handleClose)

    let removeFallback: (() => void) | undefined
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      let pressedOutside = false
      const isOutside = (e: PointerEvent) => {
        const rect = dialog.getBoundingClientRect()
        return (
          e.clientX < rect.left ||
          e.clientX > rect.right ||
          e.clientY < rect.top ||
          e.clientY > rect.bottom
        )
      }
      const onPointerDown = (e: PointerEvent) => {
        pressedOutside = isOutside(e)
      }
      const onPointerUp = (e: PointerEvent) => {
        if (pressedOutside && isOutside(e)) {
          dialog.close()
        }
      }
      dialog.addEventListener('pointerdown', onPointerDown)
      dialog.addEventListener('pointerup', onPointerUp)
      removeFallback = () => {
        dialog.removeEventListener('pointerdown', onPointerDown)
        dialog.removeEventListener('pointerup', onPointerUp)
      }
    }

    return () => {
      dialog.removeEventListener('close', handleClose)
      removeFallback?.()
    }
  }, [onClose])

  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        goPrev()
      } else if (event.key === 'ArrowRight') {
        event.preventDefault()
        goNext()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [goNext, goPrev, isOpen])

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current
    const delta = endX - touchStartX.current
    touchStartX.current = null
    if (Math.abs(delta) > 45) {
      if (delta > 0) goPrev()
      else goNext()
    }
  }

  const dialogProps = { closedby: 'any' } as Record<string, string>

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="lightbox-piece-title"
      {...dialogProps}
      className="w-full rounded-3xl outline-none"
    >
      {currentPiece && activeIndex !== null && (
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="overflow-hidden rounded-3xl border border-hairline bg-canvas shadow-2xl"
        >
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] max-h-[90dvh] overflow-y-auto">
            <div className="relative flex items-center justify-center bg-surface p-4 sm:p-6">
              <div className="relative w-full max-w-[440px] aspect-[4/5] overflow-hidden rounded-2xl shadow-lg bg-canvas">
                <img
                  src={currentPiece.image}
                  alt={`${currentPiece.brandName} — ${currentPiece.title}`}
                  width={1080}
                  height={1350}
                  className="h-full w-full object-cover"
                />
              </div>

              {pieces.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Pieza anterior"
                    className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full border border-hairline bg-canvas/90 text-ink shadow-md transition-colors hover:border-coral hover:text-coral cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Pieza siguiente"
                    className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full border border-hairline bg-canvas/90 text-ink shadow-md transition-colors hover:border-coral hover:text-coral cursor-pointer"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-8">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-coral-soft px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-coral">
                      {currentPiece.brandName}
                    </span>
                    <span className="rounded-full border border-hairline px-3 py-1 text-[11px] font-medium text-ink-soft">
                      {currentPiece.category}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => dialogRef.current?.close()}
                    autoFocus
                    aria-label="Cerrar visor"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-hairline bg-surface text-ink hover:border-coral hover:text-coral cursor-pointer"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <h1
                  id="lightbox-piece-title"
                  className="mt-5 font-serif text-2xl sm:text-3xl font-semibold leading-tight text-ink"
                >
                  {currentPiece.title}
                </h1>
                <p className="mt-2 text-sm font-medium text-coral">{currentPiece.subtitle}</p>

                <div className="mt-6 space-y-4 rounded-2xl border border-hairline bg-surface p-5">
                  <div className="flex items-start gap-3">
                    <Target className="mt-0.5 h-4 w-4 text-coral shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-ink-faint">
                        Objetivo creativo
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-ink">
                        {currentPiece.objective}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 border-t border-hairline pt-4">
                    <Layers className="mt-0.5 h-4 w-4 text-coral shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-ink-faint">
                        Formato
                      </p>
                      <p className="mt-1 text-sm text-ink">{currentPiece.format}</p>
                    </div>
                  </div>
                </div>
              </div>

              {pieces.length > 1 && (
                <div className="mt-6 border-t border-hairline pt-5">
                  <div className="flex items-center justify-between text-xs text-ink-faint mb-3">
                    <span>Explorar colección</span>
                    <span className="font-semibold text-ink">
                      {activeIndex + 1} / {pieces.length}
                    </span>
                  </div>
                  <div className="flex gap-2 overflow-x-auto pb-1">
                    {pieces.map((piece, idx) => (
                      <button
                        key={piece.id}
                        type="button"
                        onClick={() => onChangeIndex(idx)}
                        aria-label={`Ver ${piece.title}`}
                        className={`relative h-16 w-13 shrink-0 overflow-hidden rounded-lg border-2 transition-all cursor-pointer ${
                          idx === activeIndex
                            ? 'border-coral scale-105'
                            : 'border-transparent opacity-60 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={piece.image}
                          alt={piece.title}
                          width={108}
                          height={135}
                          className="h-full w-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </dialog>
  )
}
