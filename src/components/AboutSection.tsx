import { Award, ChartNoAxesCombined, GraduationCap } from 'lucide-react'
import { credentials } from '../data/portfolio'
import { Reveal } from './Reveal'

export function AboutSection() {
  return (
    <section className="container section about" id="about" aria-labelledby="about-title">
      <Reveal className="about-layout">
        <div>
          <p className="eyebrow">About</p>
          <h2 id="about-title">From software to data.</h2>
          <p className="section-lede">I’m pursuing a B.Tech in Information Technology. My projects take me from designing workflows and APIs to analyzing data and explaining what drives a prediction.</p>
          <p className="section-lede">My coursework covers object-oriented programming, data structures, and databases. I’ve applied those foundations in a team software project and independent analytics notebooks.</p>
        </div>
        <div className="credentials">
          <article>
            <span className="square-icon"><GraduationCap size={21} aria-hidden="true" /></span>
            <div>
              <p className="timeline-date">2023–2027</p>
              <h3>Parul University</h3>
              <p>B.Tech in Information Technology</p>
            </div>
          </article>
          <article>
            <span className="square-icon"><ChartNoAxesCombined size={21} aria-hidden="true" /></span>
            <div>
              <p className="timeline-date">Aug–Sep 2025</p>
              <h3>Deloitte Data Analytics Job Simulation</h3>
              <p>Forage simulation. I cleaned and queried business datasets, visualized trends, and prepared a report with recommendations for stakeholders.</p>
            </div>
          </article>
        </div>
      </Reveal>
      <Reveal className="credential-panel" delay={0.05}>
        <div className="credential-heading">
          <span className="square-icon"><Award size={21} aria-hidden="true" /></span>
          <h3>Credentials &amp; learning</h3>
        </div>
        <ul className="credential-list">
          {credentials.map(({ title, issuer }) => (
            <li key={title}><b>{title}</b><span>{issuer}</span></li>
          ))}
        </ul>
      </Reveal>
    </section>
  )
}