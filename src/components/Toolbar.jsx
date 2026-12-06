import { useState } from 'react'
import { parseCV } from '../cv.js'
import { DownloadIcon, SaveIcon, UploadIcon, XIcon } from './icons.jsx'

const TEMPLATES = [
  { id: 'classic', label: 'Classic' },
  { id: 'modern', label: 'Modern' },
  { id: 'sidebar', label: 'Sidebar' },
]

export default function Toolbar({ cv, setCV, template, setTemplate }) {
  const [error, setError] = useState('')

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(cv, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'cv.json'
    a.click()
    setTimeout(() => URL.revokeObjectURL(url), 0)
  }

  const importJson = (e) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      const parsed = parseCV(String(reader.result))
      if (parsed) {
        setCV(parsed)
        setError('')
      } else {
        setError('That file isn’t a CV export from this app. Your CV wasn’t changed.')
      }
    }
    reader.readAsText(file)
  }

  return (
    <header className="toolbar">
      <h1 className="wordmark">CV Builder</h1>

      <div className="template-picker" role="radiogroup" aria-label="Template">
        {TEMPLATES.map((t) => (
          <label key={t.id} className={`template-option${template === t.id ? ' is-active' : ''}`}>
            <input
              type="radio"
              name="template"
              value={t.id}
              checked={template === t.id}
              onChange={() => setTemplate(t.id)}
            />
            <span className={`template-thumb thumb-${t.id}`} aria-hidden="true" />
            {t.label}
          </label>
        ))}
      </div>

      <div className="toolbar-actions">
        <label className="tool-btn">
          <UploadIcon />
          <span>Import</span>
          <input type="file" accept="application/json" onChange={importJson} />
        </label>
        <button type="button" className="tool-btn" onClick={exportJson}>
          <SaveIcon />
          <span>Save JSON</span>
        </button>
        <button type="button" className="pdf-btn" onClick={() => window.print()}>
          <DownloadIcon />
          Download PDF
        </button>
      </div>

      {error && (
        <div className="toolbar-error" role="alert">
          <span>{error}</span>
          <button type="button" aria-label="Dismiss" onClick={() => setError('')}><XIcon /></button>
        </div>
      )}
    </header>
  )
}
