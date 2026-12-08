import { Braces, Database, LineChart } from 'lucide-react'
import { skills } from '../data/portfolio'
import { Reveal } from './Reveal'

const icons = [Braces, Database, LineChart]

export function SkillsSection() {
  return (
    <section className="container section" id="skills" aria-labelledby="skills-title">
      <Reveal>
        <p className="eyebrow">Skills</p>
        <h2 id="skills-title">Tools I work with.</h2>
      </Reveal>
      <div className="skills-grid">
        {skills.map(({ title, items }, index) => {
          const Icon = icons[index]
          return (
            <Reveal key={title} className="skill-card" delay={index * 0.06}>
              <span className="square-icon"><Icon size={21} aria-hidden="true" /></span>
              <h3>{title}</h3>
              <ul className="tags">{items.map((item) => <li key={item}>{item}</li>)}</ul>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
