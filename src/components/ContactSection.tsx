import { Check, Copy, Mail, Send } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { PROFILE } from '../data/portfolioData'
import { InstagramIcon } from './InstagramIcon'
import { WhatsAppIcon } from './WhatsAppIcon'

const PROJECT_TYPES = [
  'Contenido para redes sociales',
  'Publicaciones promocionales',
  'Identidad visual',
  'Ilustración digital',
  'Otro proyecto creativo',
]

export function ContactSection() {
  const [name, setName] = useState('')
  const [projectType, setProjectType] = useState(PROJECT_TYPES[0])
  const [message, setMessage] = useState('')
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.contact.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2400)
    } catch {
      window.location.href = `mailto:${PROFILE.contact.email}`
    }
  }

  const handleWhatsAppSubmit = (event: FormEvent) => {
    event.preventDefault()
    const intro = name.trim() ? `Hola Yamil, soy ${name.trim()}.` : 'Hola Yamil.'
    const detail = message.trim()
      ? message.trim()
      : 'Me gustaría conversar sobre un proyecto creativo.'
    const text = encodeURIComponent(`${intro} Me interesa: ${projectType}. ${detail}`)
    window.open(`${PROFILE.contact.whatsappUrl}?text=${text}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <section id="contacto" className="snap-section scroll-mt-18 bg-canvas py-10 sm:py-12 lg:py-14">
      <div className="mx-auto w-full max-w-5xl xl:max-w-[1220px] px-5 sm:px-8 lg:px-12">
        <div data-reveal="" className="overflow-hidden rounded-[1.85rem] border border-hairline shadow-[0_20px_50px_rgba(0,0,0,0.06)] grid grid-cols-1 lg:grid-cols-[42%_58%]">
          <div className="bg-coral-panel p-6 sm:p-8 lg:p-9 text-white flex flex-col justify-between gap-7">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-white/85">
                Contacto
              </p>
              <h2 className="mt-2 font-serif text-2xl sm:text-3xl lg:text-[2rem] font-semibold leading-[1.15] text-white">
                Hagamos que tu marca destaque visualmente
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/90">
                Cuéntame tu idea para redes sociales, identidad visual o ilustración digital. Respondo rápido por WhatsApp, Instagram o correo.
              </p>
            </div>

            <div className="space-y-2.5">
              <a
                href={PROFILE.contact.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-xl border border-white/25 bg-white/10 px-3.5 py-2.5 transition-colors hover:bg-white/20"
              >
                <span className="flex items-center gap-2.5 text-sm font-medium">
                  <WhatsAppIcon className="h-4 w-4 shrink-0" />
                  {PROFILE.contact.whatsappDisplay}
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-white/85">
                  WhatsApp
                </span>
              </a>

              <a
                href={PROFILE.contact.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-xl border border-white/25 bg-white/10 px-3.5 py-2.5 transition-colors hover:bg-white/20"
              >
                <span className="flex items-center gap-2.5 text-sm font-medium">
                  <InstagramIcon className="h-4 w-4 shrink-0" />
                  {PROFILE.contact.instagramHandle}
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-white/85">
                  Instagram
                </span>
              </a>

              <div className="flex items-center justify-between gap-2 rounded-xl border border-white/25 bg-white/10 px-3.5 py-2">
                <a
                  href={`mailto:${PROFILE.contact.email}`}
                  className="flex items-center gap-2.5 text-sm font-medium truncate hover:underline"
                >
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="truncate">{PROFILE.contact.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copiar correo electrónico"
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-semibold text-white transition-colors hover:bg-white/25 cursor-pointer shrink-0"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3" aria-hidden="true" />
                      Copiado
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" aria-hidden="true" />
                      Copiar
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleWhatsAppSubmit}
            className="bg-surface p-6 sm:p-8 lg:p-9 flex flex-col justify-center space-y-4"
          >
            <div>
              <h3 className="font-serif text-xl sm:text-2xl font-semibold text-ink">
                Envíame un mensaje
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-ink-soft">
                Al enviar se abrirá WhatsApp con tu consulta redactada para conversar de inmediato.
              </p>
            </div>

            <div>
              <label htmlFor="contact-name" className="block text-[11px] font-bold uppercase tracking-[0.16em] text-ink-soft">
                Tu nombre o marca
              </label>
              <input
                id="contact-name"
                type="text"
                required
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ej. María Gómez / Mi Emprendimiento"
                className="mt-1.5 w-full rounded-xl border border-hairline bg-surface-elevated px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-faint focus:border-coral focus:outline-none"
              />
            </div>

            <div>
              <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-ink-soft">
                ¿Qué necesitas crear?
              </span>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {PROJECT_TYPES.map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setProjectType(type)}
                    className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                      projectType === type
                        ? 'border-coral bg-coral text-white'
                        : 'border-hairline bg-surface-elevated text-ink-soft hover:border-coral/50 hover:text-ink'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-[11px] font-bold uppercase tracking-[0.16em] text-ink-soft">
                Cuéntame sobre tu proyecto
              </label>
              <textarea
                id="contact-message"
                rows={3}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tipo de piezas, cantidad aproximada o fecha ideal..."
                className="mt-1.5 w-full rounded-xl border border-hairline bg-surface-elevated px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-faint focus:border-coral focus:outline-none resize-y"
              />
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="submit"
                className="btn-organic inline-flex items-center justify-center gap-2 bg-coral px-7 py-3 text-xs font-bold uppercase tracking-[0.16em] text-white shadow-md hover:bg-coral-strong cursor-pointer"
              >
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
                Enviar por WhatsApp
              </button>
              <a
                href={`mailto:${PROFILE.contact.email}?subject=${encodeURIComponent(`Consulta: ${projectType}`)}`}
                className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-soft hover:text-coral transition-colors"
              >
                O escribir por correo →
              </a>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
