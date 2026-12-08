import { ArrowUp, ArrowUpRight, FileText, Github, Linkedin } from 'lucide-react'
import { site } from '../data/portfolio'
import { Brand } from './Brand'
import { Reveal } from './Reveal'

const contactLinks = [
  { href: site.linkedin, label: 'Connect on LinkedIn', description: 'Questions and project conversations', icon: Linkedin, featured: true },
  { href: site.github, label: 'GitHub', description: 'Browse my code and repositories', icon: Github },
  { href: site.resume, label: 'View résumé', description: 'Education, projects, and skills · PDF', icon: FileText },
]

export function ContactSection() {
  return (
    <footer className="container footer" id="contact" aria-labelledby="contact-title">
      <Reveal className="contact-panel">
        <div className="contact-intro">
          <p className="eyebrow">Contact</p>
          <h2 id="contact-title">Let’s talk.</h2>
          <p className="section-lede">Have a question about my work or a project you’d like to discuss? Get in touch on LinkedIn.</p>
        </div>
        <ul className="contact-links">
          {contactLinks.map(({ href, label, description, icon: Icon, featured }) => (
            <li key={href}>
              <a className={featured ? 'contact-link contact-link-primary' : 'contact-link'} href={href} target="_blank" rel="noreferrer">
                <span className="contact-link-icon"><Icon size={19} aria-hidden="true" /></span>
                <span className="contact-link-copy">
                  <strong>{label}</strong>
                  <small>{description}</small>
                </span>
                <ArrowUpRight className="contact-link-arrow" size={18} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
      <div className="footer-bar">
        <Brand />
        <span>© {new Date().getFullYear()} {site.name}</span>
        <a className="back-link" href="#home">Back to top <ArrowUp size={16} aria-hidden="true" /></a>
      </div>
    </footer>
  )
}
