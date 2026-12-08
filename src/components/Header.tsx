import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { navItems, site } from '../data/portfolio'
import { Brand } from './Brand'

export function Header() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const toggle = useRef<HTMLButtonElement>(null)
  const reducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll()

  useEffect(() => {
    const sections = navItems.flatMap(({ id }) => {
      const section = document.getElementById(id)
      return section ? [section] : []
    })
    const updateActive = () => {
      const current = [...sections].reverse().find((section) => section.getBoundingClientRect().top <= 120)
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      setActive(atBottom ? 'contact' : current?.id ?? '')
    }
    updateActive()
    window.addEventListener('scroll', updateActive, { passive: true })
    window.addEventListener('resize', updateActive)
    return () => {
      window.removeEventListener('scroll', updateActive)
      window.removeEventListener('resize', updateActive)
    }
  }, [])

  return (
    <header className="header" onKeyDown={(event) => {
      if (event.key === 'Escape' && open) {
        setOpen(false)
        toggle.current?.focus()
      }
    }}>
      {!reducedMotion && <motion.div className="reading-progress" style={{ scaleX: scrollYProgress }} aria-hidden="true" />}
      <div className="container header-inner">
        <Brand />
        <button
          ref={toggle}
          type="button"
          className="menu-toggle"
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          aria-controls="site-nav"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav id="site-nav" className={open ? 'nav is-open' : 'nav'} aria-label="Main">
          {navItems.map(({ id, label }) => (
            <a key={id} href={'#' + id} aria-current={active === id ? 'location' : undefined} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
          <a className="nav-resume" href={site.resume} target="_blank" rel="noreferrer">
            Résumé <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </nav>
      </div>
    </header>
  )
}
