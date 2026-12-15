import { CheckCircle2, ExternalLink, FileDown, GraduationCap, Mail } from 'lucide-react'
import { PROFILE, TOOLS } from '../data/portfolioData'
import { InstagramIcon } from './InstagramIcon'
import { WhatsAppIcon } from './WhatsAppIcon'

export function AboutSection() {
  return (
    <section id="sobre-mi" className="snap-section relative scroll-mt-18 bg-surface py-12 sm:py-14 lg:py-16">
      <div className="mx-auto w-full max-w-[1440px] 2xl:max-w-[1560px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div data-reveal="" className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-coral">Sobre Mí</p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[2.6rem] leading-[1.15] font-semibold text-ink">
              Hola, soy {PROFILE.name}
            </h2>
            <div className="mt-5 inline-flex items-center gap-2.5 rounded-full border border-hairline bg-surface-elevated px-4 py-2 text-xs font-medium text-ink-soft">
              <GraduationCap className="h-4 w-4 text-coral shrink-0" aria-hidden="true" />
              <span>
                {PROFILE.career} · {PROFILE.institution}
              </span>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href={PROFILE.cvUrl}
                download={PROFILE.cvFilename}
                className="btn-organic inline-flex items-center gap-2 bg-coral px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-white shadow-sm hover:bg-coral-strong"
              >
                <FileDown className="h-4 w-4 shrink-0" aria-hidden="true" />
                Descargar CV (PDF)
              </a>
              <a
                href={PROFILE.cvUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-surface-elevated px-4 py-2.5 text-xs font-semibold text-ink-soft transition-colors hover:border-coral/50 hover:text-coral"
              >
                <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                Ver CV
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <p className="text-base sm:text-lg leading-relaxed text-ink">{PROFILE.bio}</p>
            <div className="border-l-2 border-coral pl-5 py-1">
              <p className="text-sm sm:text-base leading-relaxed text-ink-soft">{PROFILE.focus}</p>
            </div>
          </div>
        </div>

        <div data-reveal="" className="mt-10 rounded-3xl border border-hairline bg-surface-elevated p-6 sm:p-7 lg:p-8 shadow-[0_12px_40px_rgba(0,0,0,0.03)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-0 lg:divide-x divide-hairline">
            <div className="lg:col-span-4 lg:pr-8">
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-coral">
                Experiencia &amp; Especialidades
              </h3>
              <ul className="mt-5 space-y-3.5">
                {PROFILE.experience.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm leading-snug text-ink">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 text-coral shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 lg:px-8 pt-6 lg:pt-0 border-t lg:border-t-0 border-hairline">
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-coral">
                Herramientas que domino
              </h3>
              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {TOOLS.map((tool) => (
                  <div
                    key={tool.name}
                    className="group flex items-center gap-3 rounded-2xl border border-hairline bg-surface px-3.5 py-2.5 transition-colors hover:border-coral/50"
                  >
                    <span
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-bold text-white shadow-xs"
                      style={{ backgroundColor: tool.accent }}
                    >
                      {tool.code}
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold leading-snug text-ink">{tool.name}</p>
                      <p className="text-[11px] leading-snug text-ink-faint">{tool.area}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-3 lg:pl-8 pt-6 lg:pt-0 border-t lg:border-t-0 border-hairline flex flex-col justify-between gap-6">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-coral">
                  Contacto Directo
                </h3>
                <div className="mt-5 space-y-3.5 text-sm">
                  <a
                    href={PROFILE.contact.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 text-ink hover:text-coral transition-colors"
                  >
                    <InstagramIcon className="h-4 w-4 text-coral shrink-0" />
                    <span className="truncate">{PROFILE.contact.instagramHandle}</span>
                  </a>
                  <a
                    href={PROFILE.contact.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 text-ink hover:text-coral transition-colors"
                  >
                    <WhatsAppIcon className="h-4 w-4 text-coral shrink-0" />
                    <span>{PROFILE.contact.whatsappDisplay}</span>
                  </a>
                  <a
                    href={`mailto:${PROFILE.contact.email}`}
                    className="flex items-center gap-3 text-ink hover:text-coral transition-colors"
                  >
                    <Mail className="h-4 w-4 text-coral shrink-0" aria-hidden="true" />
                    <span className="truncate">{PROFILE.contact.email}</span>
                  </a>
                </div>
              </div>

              <div className="rounded-2xl bg-coral-soft p-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-coral">
                  <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                  </span>
                  <span>Disponible</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-soft">
                  Abierta a colaboraciones con marcas, emprendimientos y proyectos creativos.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
