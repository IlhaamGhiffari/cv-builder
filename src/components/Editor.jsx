import { SECTION_KEYS, SECTION_LABELS, emptyCV, moveIn } from '../cv.js'
import SectionEditor from './SectionEditor.jsx'

export default function Editor({ cv, setCV }) {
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

  return (
    <div className="editor">
      {missing.length > 0 && (
        <select
          className="add-section"
          value=""
          onChange={(e) => e.target.value && addSection(e.target.value)}
        >
          <option value="">+ Add section</option>
          {missing.map((k) => (
            <option key={k} value={k}>{SECTION_LABELS[k]}</option>
          ))}
        </select>
      )}
      {cv.order.map((key, i) => (
        <details key={key} className="section-editor" open>
          <summary>
            <span>{SECTION_LABELS[key]}</span>
            <label className="show-hide" title="Show in CV">
              <input type="checkbox" checked={cv[key].enabled} onChange={() => toggle(key)} /> on
            </label>
            <button type="button" onClick={() => moveSection(i, -1)} disabled={i === 0}>↑</button>
            <button type="button" onClick={() => moveSection(i, 1)} disabled={i === cv.order.length - 1}>↓</button>
            <button type="button" onClick={() => removeSection(key)}>×</button>
          </summary>
          <SectionEditor cv={cv} sectionKey={key} setCV={setCV} />
        </details>
      ))}
    </div>
  )
}
