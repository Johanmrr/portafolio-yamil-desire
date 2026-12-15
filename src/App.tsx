import { AboutSection } from './components/AboutSection'
import { ContactSection } from './components/ContactSection'
import { FloatingWhatsApp } from './components/FloatingWhatsApp'
import { Footer } from './components/Footer'
import { MouseAura } from './components/MouseAura'
import { NavbarAndHero } from './components/NavbarAndHero'
import { PortfolioSection } from './components/PortfolioSection'
import { ProcessSection } from './components/ProcessSection'
import { ScrollProgressBar } from './components/ScrollProgressBar'
import { ServicesSection } from './components/ServicesSection'
import { useScrollReveal } from './hooks/useScrollReveal'
import { useTheme } from './hooks/useTheme'

export function App() {
  const { toggleTheme } = useTheme()
  useScrollReveal()

  return (
    <div className="min-h-dvh bg-canvas text-ink">
      <ScrollProgressBar />
      <MouseAura />
      <NavbarAndHero onToggleTheme={toggleTheme} />
      <main>
        <ServicesSection />
        <PortfolioSection />
        <AboutSection />
        <ProcessSection />
        <ContactSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  )
}

export default App
