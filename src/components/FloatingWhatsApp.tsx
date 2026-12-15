import { useEffect, useState } from 'react'
import { PROFILE } from '../data/portfolioData'
import { WhatsAppIcon } from './WhatsAppIcon'

export function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 420)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const message = encodeURIComponent(
    'Hola Yamil, vi tu portafolio y me gustaría conversar sobre un proyecto.'
  )

  return (
    <a
      href={`${PROFILE.contact.whatsappUrl}?text=${message}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Escribir a Yamil por WhatsApp"
      title="Escribir por WhatsApp"
      tabIndex={visible ? 0 : -1}
      className={`fixed bottom-5 right-5 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_12px_28px_rgba(37,211,102,0.4)] ring-2 ring-canvas transition-all duration-300 hover:bg-[#1ebe5d] hover:scale-105 hover:-translate-y-0.5 hover:shadow-[0_16px_34px_rgba(37,211,102,0.5)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-coral ${
        visible
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
    >
      <WhatsAppIcon className="h-6 w-6 shrink-0" />
    </a>
  )
}
