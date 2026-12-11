import { useEffect, type ReactNode } from 'react'
import Cityscape from './components/Cityscape'
import Nav from './components/Nav'
import ResumeButton from './components/ResumeButton'
import Socials from './components/Socials'
import { certifications, education, links, profile, projects, skills } from './content'

function Section({ id, title, subtitle, children }: { id: string; title: string; subtitle: string; children: ReactNode }) {
  return (
    <section id={id} className="section">
      <div className="container">
        <div className="section-head reveal">
          <p className="eyebrow">{subtitle}</p>
          <h2>{title}</h2>
        </div>
        {children}
      </div>
    </section>
  )
}

// Abstract artwork, used in place of screenshots.
function ProjectArt({ index }: { index: number }) {
  return (
    <svg className="project-art" viewBox="0 0 400 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {index === 0 ? (
        <g fill="none">
          <path d="M0 90H120L140 90L156 52L178 132L196 90H400" stroke="#B8323B" strokeWidth="2" />
          {[40, 75, 110, 145].map((y) => (
            <path key={y} d={`M250 ${y}H360`} stroke="#3a3f4a" />
          ))}
        </g>
      ) : index === 1 ? (
        <g fill="none">
          {[40, 75, 110, 145].map((y) => (
            <path key={y} d={`M0 ${y}H400`} stroke="#292D35" />
          ))}
          <path d="M0 130L50 118L90 126L130 82L170 98L215 55L260 108L300 90L345 100L400 48" stroke="#B8323B" strokeWidth="2" />
          <path d="M0 150L60 142L120 148L180 130L240 140L310 122L400 132" stroke="#A1A1AA" strokeOpacity="0.45" />
          <circle cx="215" cy="55" r="4" fill="#B8323B" />
        </g>
      ) : (
        <g fill="#121419" stroke="#3a3f4a">
          <path d="M108 90H170M230 90H292" />
          {[48, 170, 292].map((x) => (
            <rect key={x} x={x} y="66" width="60" height="48" />
          ))}
          <path d="M66 90l8 8 16-17M188 90l8 8 16-17" fill="none" stroke="#B8323B" strokeWidth="2.5" />
          <circle cx="322" cy="90" r="9" fill="none" stroke="#A1A1AA" />
        </g>
      )}
    </svg>
  )
}

export default function App() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return
          e.target.classList.add('visible')
          observer.unobserve(e.target)
        }),
      { threshold: 0.12 },
    )
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <Nav />
      <main>
        <section id="home" className="hero">
          <Cityscape />
          <div className="container hero-content">
            <p className="hero-role">{profile.role}</p>
            <h1>{profile.name}</h1>
            <p className="hero-headline">
              {profile.headline[0]} <span>{profile.headline[1]}</span>
            </p>
            <p className="hero-text">{profile.description}</p>
            <div className="actions">
              <a className="btn btn-primary" href="#projects">
                Explore My Work
              </a>
              <ResumeButton className="btn btn-ghost" />
            </div>
            <Socials />
          </div>
        </section>

        <Section id="about" title="About Me" subtitle="Get to know me">
          <div className="about">
            <div className="reveal">
              <p className="about-text">{profile.about}</p>
              <dl className="facts">
                <div>
                  <dt>Focus</dt>
                  <dd>Web Development</dd>
                </div>
                <div>
                  <dt>Studying</dt>
                  <dd>B.Tech AI &amp; Data Science</dd>
                </div>
                <div>
                  <dt>Core stack</dt>
                  <dd>React, TypeScript, MERN</dd>
                </div>
              </dl>
            </div>
            <div className="about-visual reveal" aria-hidden="true">
              <div className="tower tower-a" />
              <div className="tower tower-b" />
              <div className="tower tower-c" />
              <div className="red-line" />
              <code>&lt;web developer /&gt;</code>
            </div>
          </div>
        </Section>

        <Section id="skills" title="Technical Skills" subtitle="Technologies I work with">
          <div className="grid grid-3">
            {skills.map((group, i) => (
              <article key={group.title} className="card reveal">
                <span className="card-index">0{i + 1}</span>
                <h3>{group.title}</h3>
                <ul className="skill-list">
                  {group.items.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Section>

        <Section id="projects" title="Projects" subtitle="Selected work">
          <div className="grid grid-3">
            {projects.map((p, i) => (
              <article key={p.title} className="card project reveal">
                <ProjectArt index={i} />
                <div className="project-body">
                  <h3>{p.title}</h3>
                  <p>{p.summary}</p>
                  <ul className="points">
                    {p.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <ul className="tags">
                    {p.stack.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                  {(p.code || p.demo) && (
                    <div className="project-links">
                      {p.code && (
                        <a href={p.code} target="_blank" rel="noreferrer">
                          Source code ↗
                        </a>
                      )}
                      {p.demo && (
                        <a className="demo-link" href={p.demo} target="_blank" rel="noreferrer">
                          Live demo ↗
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="education" title="Education" subtitle="Academic background">
          <ol className="timeline">
            {education.map((e) => (
              <li key={e.degree} className="reveal">
                {e.period && <span className="period">{e.period}</span>}
                <h3>{e.degree}</h3>
                {e.institution && <p>{e.institution}</p>}
                {e.score && <p>{e.score}</p>}
              </li>
            ))}
          </ol>
        </Section>

        {certifications.length > 0 && (
          <Section id="certifications" title="Certifications" subtitle="Continued learning">
            <div className="grid grid-3">
              {certifications.map((c) => (
                <article key={c.title} className="card reveal">
                  <h3>{c.title}</h3>
                  <p>
                    {c.issuer}
                    {c.year && ` · ${c.year}`}
                  </p>
                  {c.url && (
                    <a className="cert-link" href={c.url} target="_blank" rel="noreferrer">
                      View certificate ↗
                    </a>
                  )}
                </article>
              ))}
            </div>
          </Section>
        )}

        <Section id="contact" title="Contact" subtitle="Let's work together">
          <div className="contact reveal">
            <p>I'm looking for Web Developer and entry-level software development opportunities.</p>
            {links.email && (
              <a className="contact-email" href={`mailto:${links.email}`}>
                {links.email}
              </a>
            )}
            <Socials />
          </div>
        </Section>
      </main>
      <footer>
        <div className="container">
          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>
          <a href="#home">Back to top ↑</a>
        </div>
      </footer>
    </>
  )
}
