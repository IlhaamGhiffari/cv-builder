import { SECTION_LABELS } from '../../cv.js'
import { safeHref, sectionHasContent, separated } from './shared.jsx'

function Section({ title, children }) {
  return (
    <section className="classic-section">
      <h2>{title}</h2>
      {children}
    </section>
  )
}

function BulletedEntry({ title, subtitle, dates, bullets }) {
  return (
    <div className="classic-entry">
      <div className="entry-head">
        <span className="entry-title">{title}</span>
        {dates && <span className="entry-dates">{dates}</span>}
      </div>
      {subtitle && <div className="entry-sub">{subtitle}</div>}
      {bullets && bullets.length > 0 && (
        <ul className="entry-bullets">
          {bullets.map((b, i) => (
            <li key={i}>{b}</li>
          ))}
        </ul>
      )}
    </div>
  )
}

function PlainEntry({ title, dates, lines, note }) {
  return (
    <div className="classic-entry">
      <div className="entry-head">
        <span className="entry-title">{title}</span>
        {dates && <span className="entry-dates">{dates}</span>}
      </div>
      {lines.filter(Boolean).map((l, i) => (
        <div key={i} className="entry-sub">{l}</div>
      ))}
      {note && <div className="entry-note">{note}</div>}
    </div>
  )
}

export default function ClassicTemplate({ cv }) {
  const { heading } = cv
  const contact = [
    heading.location,
    heading.email && <a key="mail" href={`mailto:${heading.email}`}>{heading.email}</a>,
    heading.phone,
    ...heading.links.filter((l) => l.label && l.url).map((l) => <a key={l.url} href={safeHref(l.url)}>{l.label}</a>),
  ].filter(Boolean)

  const body = cv.order.filter((k) => cv[k].enabled && sectionHasContent(cv[k])).map((k) => {
    const s = cv[k]
    let content
    switch (k) {
      case 'about':
        content = <p className="entry-note">{s.text}</p>
        break
      case 'education':
        content = s.entries.map((e, i) => (
          <PlainEntry
            key={i}
            title={e.school}
            dates={e.dates}
            lines={[e.degree]}
            note={[e.gpa && `GPA: ${e.gpa}`, e.courses && `Relevant Courses: ${e.courses}`].filter(Boolean).join('\n')}
          />
        ))
        break
      case 'work':
      case 'organization':
        content = s.entries.map((e, i) => (
          <BulletedEntry key={i} title={e.role} subtitle={e.org} dates={e.dates} bullets={e.bullets} />
        ))
        break
      case 'certifications':
        content = s.entries.map((e, i) => (
          <PlainEntry key={i} title={e.title} dates={e.date} lines={[e.issuer]} note={e.credentialId && `Credential ID: ${e.credentialId}`} />
        ))
        break
      case 'skills':
        content = s.groups.map((g, i) => (
          <p key={i} className="entry-note"><strong>{g.label}:</strong> {g.items}</p>
        ))
        break
      case 'projects':
        content = s.entries.map((e, i) => (
          <BulletedEntry
            key={i}
            title={<><strong>{e.title}</strong>{e.tagline && <em> | {e.tagline}</em>}</>}
            bullets={e.bullets}
          />
        ))
        break
      case 'other':
        content = s.entries.map((e, i) => (
          <PlainEntry key={i} title={<strong>{e.title}</strong>} dates={e.date} lines={[]} note={e.body} />
        ))
        break
    }
    return <Section key={k} title={SECTION_LABELS[k]}>{content}</Section>
  })

  return (
    <article className="classic">
      <header className="classic-heading">
        <h1>{heading.name}</h1>
        <p className="classic-contact">{separated(contact)}</p>
      </header>
      {body}
    </article>
  )
}
