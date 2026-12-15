import { ArrowUpRight, Compass, Layers, Megaphone, PenTool } from 'lucide-react'
import type { MouseEvent } from 'react'
import { MARQUEE_ITEMS_PORTFOLIO, SERVICES } from '../data/portfolioData'
import { MarqueeRibbon } from './MarqueeRibbon'

const SERVICE_ICONS = [Layers, Megaphone, Compass, PenTool]

export function ServicesSection() {
  const handleCardMove = (event: MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`)
    event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`)
  }

  return (
    <section
      id="servicios"
      className="snap-section relative scroll-mt-18 flex flex-col justify-between bg-canvas overflow-hidden lg:min-h-[calc(100dvh-72px)]"
    >
      <div className="flex flex-1 items-center py-10 sm:py-12 lg:py-8">
        <div className="mx-auto w-full max-w-[1440px] 2xl:max-w-[1560px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div data-reveal="" className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-coral" aria-hidden="true" />
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-coral">Servicios</p>
            </div>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl leading-[1.12] font-semibold text-ink">
              Soluciones visuales diseñadas para destacar
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-ink-soft">
            Diseño gráfico, contenido estratégico e ilustración digital pensados para marcas y emprendimientos con personalidad.
          </p>
        </div>

        <div className="mt-6 lg:mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
          {SERVICES.map((service, index) => {
            const Icon = SERVICE_ICONS[index] ?? Compass
            return (
              <article
                key={service.number}
                data-reveal=""
                onMouseMove={handleCardMove}
                className="service-card group relative flex flex-col justify-between overflow-hidden rounded-[1.6rem] border border-hairline bg-surface p-5 transition-all duration-300 hover:-translate-y-1.5 hover:border-coral/60 hover:shadow-[0_20px_44px_rgba(255,92,92,0.12)]"
              >
                <div
                  className="pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full bg-coral/8 transition-transform duration-500 group-hover:scale-125 group-hover:bg-coral/15"
                  aria-hidden="true"
                />
                <div
                  className="dot-grid pointer-events-none absolute right-3 top-3 h-10 w-10 opacity-10 transition-opacity duration-300 group-hover:opacity-25"
                  aria-hidden="true"
                />

                <div className="relative z-10">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-coral-soft text-coral transition-colors duration-300 group-hover:bg-coral group-hover:text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-serif text-xl font-semibold text-coral/55 transition-colors group-hover:text-coral">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="mt-4 font-serif text-[1.18rem] font-semibold text-ink leading-snug">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                    {service.description}
                  </p>
                </div>

                <div className="relative z-10 mt-4 pt-3.5 border-t border-hairline">
                  <div className="flex flex-wrap gap-1.5">
                    {service.deliverables.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-hairline bg-surface-elevated px-2.5 py-0.5 text-[11px] font-medium text-ink-soft transition-colors group-hover:border-coral/35 group-hover:text-ink"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href="#contacto"
                    className="mt-3.5 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-coral transition-transform group-hover:translate-x-0.5"
                  >
                    Cotizar servicio
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            )
          })}
        </div>
        </div>
      </div>

      <MarqueeRibbon items={MARQUEE_ITEMS_PORTFOLIO} tone="coral" />
    </section>
  )
}
