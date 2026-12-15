import { ArrowUp, Mail } from 'lucide-react'
import { NAV_LINKS, PROFILE } from '../data/portfolioData'
import { BrandMark } from './BrandMark'
import { InstagramIcon } from './InstagramIcon'
import { WhatsAppIcon } from './WhatsAppIcon'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="border-t border-hairline bg-surface py-12">
      <div className="mx-auto w-full max-w-[1440px] 2xl:max-w-[1560px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="flex flex-col items-center text-center md:flex-row md:items-center md:text-left justify-between gap-7 pb-8 border-b border-hairline">
          <div className="flex flex-col items-center md:flex-row gap-3">
            <BrandMark className="h-10 w-10" />
            <div>
              <p className="font-serif text-lg font-semibold text-ink">{PROFILE.name}</p>
              <p className="text-xs text-ink-faint">
                {PROFILE.role} · {PROFILE.career} (ITLA)
              </p>
            </div>
          </div>

          <nav aria-label="Enlaces del pie de página" className="flex flex-wrap justify-center gap-x-6 gap-y-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-soft hover:text-coral transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center justify-center gap-3">
            <a
              href={PROFILE.contact.instagramUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram de Yamil Desire Avila"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-hairline bg-surface-elevated text-ink-soft hover:border-coral hover:text-coral transition-colors"
            >
              <InstagramIcon className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.contact.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp de Yamil Desire Avila"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-hairline bg-surface-elevated text-ink-soft hover:border-coral hover:text-coral transition-colors"
            >
              <WhatsAppIcon className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${PROFILE.contact.email}`}
              aria-label="Correo de Yamil Desire Avila"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-hairline bg-surface-elevated text-ink-soft hover:border-coral hover:text-coral transition-colors"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ink-faint">
          <p>
            © {CURRENT_YEAR} {PROFILE.name}. Portafolio creativo · {PROFILE.country}.
          </p>
          <a
            href="#inicio"
            className="inline-flex items-center gap-1.5 font-semibold text-ink-soft hover:text-coral transition-colors"
          >
            Volver arriba
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}
