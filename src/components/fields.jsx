import { DownIcon, PlusIcon, TrashIcon, UpIcon, XIcon } from './icons.jsx'

export function IconButton({ label, children, ...rest }) {
  return (
    <button type="button" className="icon-btn" aria-label={label} title={label} {...rest}>
      {children}
    </button>
  )
}

export function TextField({ label, value, onChange, type = 'text', placeholder }) {
  return (
    <label className="field">
      <span>{label}</span>
      <input type={type} value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
    </label>
  )
}

export function TextArea({ label, value, onChange }) {
  return (
    <label className="field">
      <span>{label}</span>
      <textarea rows={value && value.length > 80 ? 4 : 2} value={value} onChange={(e) => onChange(e.target.value)} />
    </label>
  )
}

export function BulletList({ bullets, onChange }) {
  return (
    <div className="field">
      <span>Bullet points</span>
      {bullets.map((b, i) => (
        <div key={i} className="bullet-row">
          <span className="bullet-dot" aria-hidden="true" />
          <input
            aria-label={`Bullet ${i + 1}`}
            value={b}
            onChange={(e) => onChange(bullets.map((x, j) => (j === i ? e.target.value : x)))}
          />
          <IconButton label="Remove bullet" onClick={() => onChange(bullets.filter((_, j) => j !== i))}>
            <XIcon />
          </IconButton>
        </div>
      ))}
      <button type="button" className="add" onClick={() => onChange([...bullets, ''])}>
        <PlusIcon /> Add bullet
      </button>
    </div>
  )
}

// First non-empty text field of an entry, used as the card's title so a long
// list stays scannable.
const entryTitle = (entry) =>
  Object.values(entry).find((v) => typeof v === 'string' && v.trim())?.trim()

export function EntryList({ entries, renderEntry, onAdd, onRemove, onMove, addLabel = 'Add entry' }) {
  return (
    <div className="entry-list">
      {entries.map((entry, i) => (
        <div key={i} className="entry-card">
          <div className="entry-head-row">
            <span className={`entry-name${entryTitle(entry) ? '' : ' is-empty'}`}>
              {entryTitle(entry) || 'Untitled'}
            </span>
            <IconButton label="Move up" onClick={() => onMove(i, -1)} disabled={i === 0}><UpIcon /></IconButton>
            <IconButton label="Move down" onClick={() => onMove(i, 1)} disabled={i === entries.length - 1}><DownIcon /></IconButton>
            <IconButton label="Remove" className="icon-btn danger" onClick={() => onRemove(i)}><TrashIcon /></IconButton>
          </div>
          {renderEntry(entry, i)}
        </div>
      ))}
      <button type="button" className="add" onClick={onAdd}>
        <PlusIcon /> {addLabel}
      </button>
    </div>
  )
}
