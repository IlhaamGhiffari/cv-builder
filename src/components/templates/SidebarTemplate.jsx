import { SECTION_LABELS } from '../../cv.js'
import { safeHref, sectionHasContent } from './shared.jsx'

const RAIL = ['skills', 'certifications']
const MAIN = ['about', 'education', 'work', 'organization', 'projects', 'other']

export default function SidebarTemplate({ cv }) {
  const { heading } = cv
  const enabled = cv.order.filter((k) => cv[k].enabled && sectionHasContent(cv[k]))
  const rail = enabled.filter((k) => RAIL.includes(k))
  const main = enabled.filter((k) => MAIN.includes(k))

  return (
    <article className="sidebar">
      <header className="sidebar-heading">
        <h1>{heading.name}</h1>
        {heading.location && <p>{heading.location}</p>}
      </header>
      <div className="sidebar-body">
        <aside className="sidebar-rail">
          <Section title="Contact">
            {heading.email && <p><a href={`mailto:${heading.email}`}>{heading.email}</a></p>}
            {heading.phone && <p>{heading.phone}</p>}
            {heading.links.filter((l) => l.label && l.url).map((l) => (
              <p key={l.url}><a href={safeHref(l.url)}>{l.label}</a></p>
            ))}
          </Section>
          {rail.map((k) => (
            <Section key={k} title={SECTION_LABELS[k]}>{renderRail(k, cv[k])}</Section>
          ))}
        </aside>
        <main className="sidebar-main">
          {main.map((k) => (
            <Section key={k} title={SECTION_LABELS[k]}>{renderMain(k, cv[k])}</Section>
          ))}
        </main>
      </div>
    </article>
  )
}

function Section({ title, children }) {
  return (
    <section className="sidebar-section">
      <h2>{title}</h2>
      {children}
    </section>
  )
}

function renderRail(k, s) {
  if (k === 'skills') {
    return s.groups.map((g, i) => (
      <p key={i} className="rail-line"><strong>{g.label}:</strong> {g.items}</p>
    ))
  }
  return s.entries.map((e, i) => (
    <div key={i} className="rail-entry">
      <strong>{e.title}</strong>
      {e.date && <div className="rail-date">{e.date}</div>}
      {e.issuer && <div>{e.issuer}</div>}
    </div>
  ))
}

function renderMain(k, s) {
  switch (k) {
    case 'about':
      return <p>{s.text}</p>
    case 'education':
      return s.entries.map((e, i) => (
        <div key={i} className="main-entry">
          <div className="entry-head">
            <span className="entry-title">{e.school}</span>
            <span className="entry-dates">{e.dates}</span>
          </div>
          <div className="entry-sub">{e.degree}</div>
          <p className="main-note">{[e.gpa && `GPA: ${e.gpa}`, e.courses && `Relevant Courses: ${e.courses}`].filter(Boolean).join('\n')}</p>
        </div>
      ))
    case 'work':
    case 'organization':
      return s.entries.map((e, i) => (
        <div key={i} className="main-entry">
          <div className="entry-head">
            <span className="entry-title">{e.role}</span>
            <span className="entry-dates">{e.dates}</span>
          </div>
          <div className="entry-sub">{e.org}</div>
          {e.bullets && e.bullets.length > 0 && (
            <ul className="entry-bullets">
              {e.bullets.map((b, j) => (
                <li key={j}>{b}</li>
              ))}
            </ul>
          )}
        </div>
      ))
    case 'projects':
      return s.entries.map((e, i) => (
        <div key={i} className="main-entry">
          <div className="entry-head">
            <span className="entry-title"><strong>{e.title}</strong></span>
          </div>
          {e.tagline && <div className="entry-sub">{e.tagline}</div>}
          {e.bullets && e.bullets.length > 0 && (
            <ul className="entry-bullets">
              {e.bullets.map((b, j) => (
                <li key={j}>{b}</li>
              ))}
            </ul>
          )}
        </div>
      ))
    case 'other':
      return s.entries.map((e, i) => (
        <div key={i} className="main-entry">
          <div className="entry-head">
            <span className="entry-title"><strong>{e.title}</strong></span>
            {e.date && <span className="entry-dates">{e.date}</span>}
          </div>
          {e.body && <p className="main-note">{e.body}</p>}
        </div>
      ))
  }
}
