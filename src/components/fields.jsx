export function TextField({ label, value, onChange }) {
  return (
    <label className="field">
      <span>{label}</span>
      <input value={value} onChange={(e) => onChange(e.target.value)} />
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
      <span>Bullets</span>
      {bullets.map((b, i) => (
        <div key={i} className="bullet-row">
          <input value={b} onChange={(e) => onChange(bullets.map((x, j) => (j === i ? e.target.value : x)))} />
          <button type="button" onClick={() => onChange(bullets.filter((_, j) => j !== i))}>−</button>
        </div>
      ))}
      <button type="button" className="add" onClick={() => onChange([...bullets, ''])}>+ Add bullet</button>
    </div>
  )
}

export function EntryList({ entries, renderEntry, onAdd, onRemove, onMove }) {
  return (
    <div className="entry-list">
      {entries.map((entry, i) => (
        <div key={i} className="entry-card">
          <div className="entry-actions">
            <button type="button" onClick={() => onMove(i, -1)} disabled={i === 0}>↑</button>
            <button type="button" onClick={() => onMove(i, 1)} disabled={i === entries.length - 1}>↓</button>
            <button type="button" onClick={() => onRemove(i)}>Remove</button>
          </div>
          {renderEntry(entry, i)}
        </div>
      ))}
      <button type="button" className="add" onClick={onAdd}>+ Add entry</button>
    </div>
  )
}
