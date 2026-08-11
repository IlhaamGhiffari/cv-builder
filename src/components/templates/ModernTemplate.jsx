import { SECTION_LABELS } from '../../cv.js'
import { safeHref, sectionHasContent, separated } from './shared.jsx'

export default function ModernTemplate({ cv }) {
  const { heading } = cv
  const contact = [
    heading.location,
    heading.email && <a key="mail" href={`mailto:${heading.email}`}>{heading.email}</a>,
    heading.phone,
    ...heading.links.filter((l) => l.label && l.url).map((l) => <a key={l.url} href={safeHref(l.url)}>{l.label}</a>),
  ].filter(Boolean)

  return (
    <article className="modern">
      <header className="modern-heading">
        <h1>{heading.name}</h1>
        <p className="modern-contact">{separated(contact, ' · ')}</p>
      </header>
      {cv.order.filter((k) => cv[k].enabled && sectionHasContent(cv[k])).map((k) => (
        <section key={k} className="modern-section">
          <h2>{SECTION_LABELS[k]}</h2>
          {renderContent(k, cv[k])}
        </section>
      ))}
    </article>
  )
}

function bullets(list) {
  if (!list || list.length === 0) return null
  return (
    <ul className="modern-bullets">
      {list.map((b, i) => (
        <li key={i}>{b}</li>
      ))}
    </ul>
  )
}

function renderContent(k, s) {
  switch (k) {
    case 'about':
      return <p className="modern-text">{s.text}</p>
    case 'education':
      return s.entries.map((e, i) => (
        <div key={i} className="modern-card">
          <div className="modern-head">
            <span className="modern-title">{e.school}</span>
            <span className="modern-dates">{e.dates}</span>
          </div>
          <div className="modern-sub">{e.degree}</div>
          {(e.gpa || e.courses) && (
            <p className="modern-text">
              {[e.gpa && `GPA: ${e.gpa}`, e.courses && `Relevant Courses: ${e.courses}`].filter(Boolean).join('\n')}
            </p>
          )}
        </div>
      ))
    case 'work':
    case 'organization':
      return s.entries.map((e, i) => (
        <div key={i} className="modern-card">
          <div className="modern-head">
            <span className="modern-title">{e.role}</span>
            <span className="modern-dates">{e.dates}</span>
          </div>
          <div className="modern-sub">{e.org}</div>
          {bullets(e.bullets)}
        </div>
      ))
    case 'certifications':
      return s.entries.map((e, i) => (
        <div key={i} className="modern-card">
          <div className="modern-head">
            <span className="modern-title">{e.title}</span>
            <span className="modern-dates">{e.date}</span>
          </div>
          <div className="modern-sub">{e.issuer}</div>
          {e.credentialId && <p className="modern-text">Credential ID: {e.credentialId}</p>}
        </div>
      ))
    case 'skills':
      return s.groups.map((g, i) => (
        <p key={i} className="modern-text"><strong>{g.label}:</strong> {g.items}</p>
      ))
    case 'projects':
      return s.entries.map((e, i) => (
        <div key={i} className="modern-card">
          <div className="modern-head">
            <span className="modern-title"><strong>{e.title}</strong></span>
          </div>
          {e.tagline && <div className="modern-sub">{e.tagline}</div>}
          {bullets(e.bullets)}
        </div>
      ))
    case 'other':
      return s.entries.map((e, i) => (
        <div key={i} className="modern-card">
          <div className="modern-head">
            <span className="modern-title"><strong>{e.title}</strong></span>
            {e.date && <span className="modern-dates">{e.date}</span>}
          </div>
          {e.body && <p className="modern-text">{e.body}</p>}
        </div>
      ))
  }
}
