import { SECTION_KEYS, SECTION_LABELS, emptyCV, moveIn } from '../cv.js'
import SectionEditor from './SectionEditor.jsx'
import { EntryList, IconButton, TextField } from './fields.jsx'
import { cleanPhone, emailError, phoneError, urlError } from '../validate.js'
import { ChevronIcon, DownIcon, TrashIcon, UpIcon } from './icons.jsx'

const itemCount = (s) => s.entries?.length ?? s.groups?.length ?? null

export default function Editor({ cv, setCV }) {
  const patchHeading = (fn) => setCV((prev) => ({ ...prev, heading: fn(prev.heading) }))

  const toggle = (key) =>
    setCV((prev) => ({ ...prev, [key]: { ...prev[key], enabled: !prev[key].enabled } }))

  const moveSection = (i, d) =>
    setCV((prev) => {
      const order = moveIn(prev.order, i, d)
      return order === prev.order ? prev : { ...prev, order }
    })

  const removeSection = (key) =>
    setCV((prev) => {
      const rest = { ...prev }
      delete rest[key]
      return { ...rest, order: prev.order.filter((k) => k !== key) }
    })

  const addSection = (key) =>
    setCV((prev) => ({ ...prev, [key]: emptyCV()[key], order: [...prev.order, key] }))

  const missing = SECTION_KEYS.filter((k) => !cv.order.includes(k))
  const stop = (e) => e.stopPropagation()

  return (
    <div className="editor">
      <details className="section-card" open>
        <summary>
          <ChevronIcon className="chevron" />
          <span className="section-name">Your details</span>
        </summary>
        <div className="section-body">
          <TextField label="Full name" value={cv.heading.name} onChange={(v) => patchHeading((h) => ({ ...h, name: v }))} />
          <div className="field-pair">
            <TextField label="Email" type="email" placeholder="name@example.com" validate={emailError} value={cv.heading.email} onChange={(v) => patchHeading((h) => ({ ...h, email: v }))} />
            <TextField label="Phone" type="tel" inputMode="tel" placeholder="+62 812 3456 7890" validate={phoneError} clean={cleanPhone} value={cv.heading.phone} onChange={(v) => patchHeading((h) => ({ ...h, phone: v }))} />
          </div>
          <TextField label="Location" value={cv.heading.location} onChange={(v) => patchHeading((h) => ({ ...h, location: v }))} />
          <EntryList
            addLabel="Add link"
            entries={cv.heading.links}
            onAdd={() => patchHeading((h) => ({ ...h, links: [...h.links, { label: '', url: '' }] }))}
            onRemove={(i) => patchHeading((h) => ({ ...h, links: h.links.filter((_, j) => j !== i) }))}
            onMove={(i, d) => patchHeading((h) => ({ ...h, links: moveIn(h.links, i, d) }))}
            renderEntry={(l, i) => (
              <div className="field-pair">
                <TextField label="Shown as" value={l.label} onChange={(v) => patchHeading((h) => ({ ...h, links: h.links.map((x, j) => (j === i ? { ...x, label: v } : x)) }))} />
                <TextField label="URL" type="url" placeholder="https://" validate={urlError} value={l.url} onChange={(v) => patchHeading((h) => ({ ...h, links: h.links.map((x, j) => (j === i ? { ...x, url: v } : x)) }))} />
              </div>
            )}
          />
        </div>
      </details>

      {cv.order.map((key, i) => {
        const count = itemCount(cv[key])
        const on = cv[key].enabled
        return (
          <details key={key} className={`section-card${on ? '' : ' is-off'}`} open>
            <summary>
              <ChevronIcon className="chevron" />
              <span className="section-name">
                {SECTION_LABELS[key]}
                {count !== null && <span className="section-count">{count}</span>}
              </span>
              <label className="switch" title={on ? 'Shown in CV' : 'Hidden from CV'} onClick={stop}>
                <input type="checkbox" checked={on} onChange={() => toggle(key)} aria-label={`Show ${SECTION_LABELS[key]} in CV`} />
                <span className="switch-track" aria-hidden="true" />
              </label>
              <span className="section-tools" onClick={stop}>
                <IconButton label="Move section up" onClick={() => moveSection(i, -1)} disabled={i === 0}><UpIcon /></IconButton>
                <IconButton label="Move section down" onClick={() => moveSection(i, 1)} disabled={i === cv.order.length - 1}><DownIcon /></IconButton>
                <IconButton label={`Remove ${SECTION_LABELS[key]}`} className="icon-btn danger" onClick={() => removeSection(key)}><TrashIcon /></IconButton>
              </span>
            </summary>
            <div className="section-body">
              <SectionEditor cv={cv} sectionKey={key} setCV={setCV} />
            </div>
          </details>
        )
      })}

      {missing.length > 0 && (
        <div className="add-section">
          <span>Add a section</span>
          <div className="add-section-options">
            {missing.map((k) => (
              <button key={k} type="button" onClick={() => addSection(k)}>+ {SECTION_LABELS[k]}</button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
