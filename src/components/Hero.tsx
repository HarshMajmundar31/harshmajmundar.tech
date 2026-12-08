import { ArrowDownRight, ArrowUpRight, Github } from 'lucide-react'
import { site } from '../data/portfolio'
import { Reveal } from './Reveal'

export function Hero() {
  return (
    <section className="hero container" id="home" aria-labelledby="hero-title">
      <Reveal eager className="hero-copy">
        <p className="eyebrow"><span className="status-dot" /> Harsh Majmundar</p>
        <h1 id="hero-title">I build web apps and work <span>with data.</span></h1>
        <p className="hero-lede">I’m an IT student at Parul University. My work includes a creator marketplace, a customer churn pipeline, and a notebook on India’s mid-range smartphone market.</p>
        <div className="actions">
          <a className="button button-primary" href="#work">Explore my work <ArrowDownRight size={18} aria-hidden="true" /></a>
          <a className="button button-secondary" href={site.resume} target="_blank" rel="noreferrer">View résumé <ArrowUpRight size={17} aria-hidden="true" /></a>
          <a className="text-button hero-github" href={site.github} target="_blank" rel="noreferrer"><Github size={17} aria-hidden="true" /> GitHub</a>
        </div>
      </Reveal>
    </section>
  )
}
