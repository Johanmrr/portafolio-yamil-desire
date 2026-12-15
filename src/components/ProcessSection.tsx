import { ArrowRight, CheckCircle2, PenTool, Rocket, Search, Sparkles } from 'lucide-react'
import type { MouseEvent } from 'react'
import { PROCESS_STEPS } from '../data/portfolioData'

const PROCESS_ICONS = [Search, Sparkles, PenTool, Rocket]

export function ProcessSection() {
  const handleCardMove = (event: MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`)
    event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`)
  }

  return (
    <section
      id="proceso"
      className="snap-section relative scroll-mt-18 bg-surface py-12 sm:py-16 lg:py-18 overflow-hidden"
    >
      <div className="mx-auto w-full max-w-[1440px] 2xl:max-w-[1560px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div
          data-reveal=""
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-4"
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-coral" aria-hidden="true" />
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-coral">
                Proceso Creativo
              </p>
            </div>
            <h2 className="mt-2.5 font-serif text-3xl sm:text-4xl lg:text-[2.55rem] leading-[1.13] font-semibold text-ink">
              Cómo transformo una idea en contenido visual memorable
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-ink-soft">
            Un flujo claro en cuatro etapas para que cada pieza tenga propósito, coherencia visual y esté lista para destacar desde el primer segundo.
          </p>
        </div>

        <div className="relative mt-10 lg:mt-12">
          <div
            aria-hidden="true"
            className="pointer-events-none hidden lg:block absolute top-[1.05rem] left-[4%] right-[12%] h-[2px] bg-gradient-to-r from-coral/35 via-coral/70 to-coral/35"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {PROCESS_STEPS.map((item, index) => {
              const Icon = PROCESS_ICONS[index] ?? Sparkles
              const isLast = index === PROCESS_STEPS.length - 1
              return (
                <div key={item.step} className="relative flex flex-col">
                  <div className="hidden lg:flex items-center justify-between mb-5 px-2">
                    <div className="relative z-10 inline-flex items-center gap-2 rounded-full border border-coral/35 bg-surface-elevated px-3.5 py-1.5 shadow-xs">
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-coral text-[10px] font-bold text-white">
                        {item.step}
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-ink-soft">
                        Paso {index + 1}
                      </span>
                    </div>

                    {!isLast && (
                      <span
                        aria-hidden="true"
                        className="relative z-10 -mr-5 inline-flex h-7 w-7 items-center justify-center rounded-full border border-coral/35 bg-surface text-coral shadow-xs"
                      >
                        <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    )}
                  </div>

                  <article
                    data-reveal=""
                    onMouseMove={handleCardMove}
                    className="service-card group relative flex flex-1 flex-col justify-between overflow-hidden rounded-[1.6rem] border border-hairline bg-surface-elevated p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-coral/60 hover:shadow-[0_20px_44px_rgba(255,92,92,0.12)]"
                  >
                    <div
                      className="pointer-events-none absolute -right-7 -top-7 h-24 w-24 rounded-full bg-coral/8 transition-transform duration-500 group-hover:scale-125 group-hover:bg-coral/15"
                      aria-hidden="true"
                    />
                    <div
                      className="dot-grid pointer-events-none absolute right-3 top-3 h-10 w-10 opacity-10 transition-opacity duration-300 group-hover:opacity-25"
                      aria-hidden="true"
                    />

                    <div className="relative z-10">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-coral-soft text-coral transition-colors duration-300 group-hover:bg-coral group-hover:text-white">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span className="font-serif text-2xl font-semibold text-coral/45 transition-colors group-hover:text-coral">
                          {item.step}
                        </span>
                      </div>

                      <h3 className="mt-5 font-serif text-xl font-semibold text-ink leading-snug">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">
                        {item.description}
                      </p>
                    </div>

                    <div className="relative z-10 mt-5 pt-4 border-t border-hairline">
                      <div className="inline-flex items-center gap-2 rounded-full border border-hairline bg-surface px-3 py-1 text-[11px] font-semibold text-ink transition-colors group-hover:border-coral/40">
                        <CheckCircle2 className="h-3.5 w-3.5 text-coral shrink-0" aria-hidden="true" />
                        <span>{item.deliverable}</span>
                      </div>
                    </div>
                  </article>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
