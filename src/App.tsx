import { useEffect } from 'react'
import { MotionConfig } from 'framer-motion'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { ProjectSection } from './components/ProjectSection'
import { AboutSection } from './components/AboutSection'
import { SkillsSection } from './components/SkillsSection'
import { ContactSection } from './components/ContactSection'

export default function App() {
  useEffect(() => {
    const initialTarget = document.getElementById(window.location.hash.slice(1))
    initialTarget?.scrollIntoView({ behavior: 'instant' })
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <ProjectSection />
        <AboutSection />
        <SkillsSection />
      </main>
      <ContactSection />
    </MotionConfig>
  )
}
