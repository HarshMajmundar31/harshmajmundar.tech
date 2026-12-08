import { ArrowRight, ArrowUpRight, ChevronDown, Database, GitBranch, Github, ListChecks } from 'lucide-react'
import { site } from '../data/portfolio'
import { Reveal } from './Reveal'

const churnStages = [
  { icon: Database, title: 'Explore', tool: 'SQLite & Pandas' },
  { icon: GitBranch, title: 'Predict', tool: 'XGBoost & SHAP' },
  { icon: ListChecks, title: 'Act', tool: 'Python retention rules' },
]

const projectLinks = [
  { href: '#crevio', label: 'CREVIO' },
  { href: '#churn', label: 'Customer churn' },
  { href: '#mobile-analysis', label: 'Mobile analysis' },
]

export function ProjectSection() {
  return (
    <section className="container section work-section" id="work" aria-labelledby="work-title">
      <Reveal className="work-heading">
        <div>
          <p className="eyebrow">Work</p>
          <h2 id="work-title">Selected projects.</h2>
        </div>
        <nav className="project-jumps" aria-label="Go to a project">
          {projectLinks.map(({ href, label }) => <a key={href} href={href}>{label} <ArrowRight size={14} aria-hidden="true" /></a>)}
        </nav>
      </Reveal>

      <div className="projects">
        <article className="project-card featured" id="crevio" aria-labelledby="crevio-title">
          <Reveal className="project-intro">
            <div>
              <p className="eyebrow">Full-stack · Final-year group project</p>
              <h3 id="crevio-title">CREVIO</h3>
              <p className="project-summary">A platform for brands and creators to run campaigns, agree to contract terms, and track deliverables in one workspace.</p>
              <div className="actions project-actions">
                <a className="button button-primary" href={site.crevio} target="_blank" rel="noreferrer">Open live site <ArrowUpRight size={16} aria-hidden="true" /></a>
                <a className="button button-secondary" href={site.crevioSource} target="_blank" rel="noreferrer"><Github size={17} aria-hidden="true" /> View source</a>
              </div>
              <ul className="tags project-tags">
                {['React', 'TypeScript', 'Node.js', 'PostgreSQL'].map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
            <a className="website-preview" href={site.crevio} target="_blank" rel="noreferrer" aria-label="Open the CREVIO live website">
              <div className="preview-toolbar">
                <span className="window-dots" aria-hidden="true"><i /><i /><i /></span>
                <span>crevio.co.in</span>
              </div>
              <img className="preview-image" src={import.meta.env.BASE_URL + 'crevio-preview.webp'} width="1120" height="660" alt="CREVIO’s public website for brand and creator collaborations" loading="lazy" />
              <span className="preview-caption"><b>CREVIO homepage</b><ArrowUpRight size={20} aria-hidden="true" /></span>
            </a>
          </Reveal>
          <details className="case-study">
            <summary><span>Read the CREVIO case study</span><ChevronDown size={20} aria-hidden="true" /></summary>
            <div className="case-grid">
              <div><h4>Creator selection</h4><p>Brands receive pitches and portfolio evidence. The Creator Fit Score compares engagement, content quality, audience fit, and reliability.</p></div>
              <div><h4>Contract integrity</h4><p>Both parties sign the agreed contract. CREVIO stores a SHA-256 hash of the terms so the signed version can be verified later.</p></div>
              <div><h4>Deliverable review</h4><p>The decision engine checks submitted work against contract requirements, deadlines, and disclosure rules. Blocker reasons show what needs follow-up.</p></div>
            </div>
          </details>
        </article>

        <div className="analysis-projects">
          <article className="project-card churn-card" id="churn" aria-labelledby="churn-title">
            <Reveal className="analysis-content">
              <p className="eyebrow">Machine learning</p>
              <h3 id="churn-title">Customer Churn Prediction</h3>
              <p className="project-summary">A Python pipeline that analyzes customer activity, explains XGBoost predictions with SHAP, and maps churn signals to retention actions.</p>
              <ol className="churn-flow" aria-label="Churn project workflow">
                {churnStages.map(({ icon: Icon, title, tool }) => (
                  <li key={title}>
                    <span className="square-icon"><Icon size={19} aria-hidden="true" /></span>
                    <span><b>{title}</b><small>{tool}</small></span>
                  </li>
                ))}
              </ol>
              <div className="actions project-actions">
                <a className="button button-secondary" href={site.churnSource} target="_blank" rel="noreferrer"><Github size={17} aria-hidden="true" /> View pipeline</a>
              </div>
            </Reveal>
            <details className="case-study">
              <summary><span>Read the churn case study</span><ChevronDown size={20} aria-hidden="true" /></summary>
              <div className="case-grid">
                <div><h4>Explore customer behavior</h4><p>The pipeline uses generated customer records to explore usage, login activity, and support interactions with SQL.</p></div>
                <div><h4>Explain and act</h4><p>SHAP explains which inputs influence the model’s predictions. A separate rules script assigns retention actions based on customer signals.</p></div>
              </div>
            </details>
          </article>

          <article className="project-card mobile-card" id="mobile-analysis" aria-labelledby="mobile-title">
            <Reveal className="analysis-content">
              <p className="eyebrow">Exploratory data analysis</p>
              <h3 id="mobile-title">Mobile Dataset Analysis</h3>
              <p className="project-summary">A 2025 notebook comparing specs across smartphone brands in India’s ₹20,000–₹30,000 price range.</p>
              <figure className="analysis-chart">
                <a href={site.mobileNotebook} target="_blank" rel="noreferrer" aria-label="Open the original notebook with the average battery capacity chart">
                  <img src={import.meta.env.BASE_URL + 'mobile-analysis-chart.png'} width="989" height="590" alt="Bar chart from the notebook comparing average battery capacity in mAh by smartphone brand" loading="lazy" />
                </a>
                <figcaption>Average battery capacity by brand · From the project notebook</figcaption>
              </figure>
              <div className="actions project-actions">
                <a className="button button-secondary" href={site.mobileNotebook} target="_blank" rel="noreferrer">Open notebook <ArrowUpRight size={17} aria-hidden="true" /></a>
              </div>
            </Reveal>
            <details className="case-study">
              <summary><span>Read the analysis notes</span><ChevronDown size={20} aria-hidden="true" /></summary>
              <div className="case-grid">
                <div><h4>Clean the inputs</h4><p>The notebook converts price, RAM, and battery strings to numbers, then filters phones by their Indian launch price.</p></div>
                <div><h4>Compare across brands</h4><p>Pandas groups the filtered phones by manufacturer and computes average price, RAM, and battery capacity. Matplotlib charts the battery comparison.</p></div>
              </div>
            </details>
          </article>
        </div>
      </div>
    </section>
  )
}
