import { useState } from 'react'
import { parseCV } from '../cv.js'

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
        setError('Invalid CV JSON file - nothing changed.')
      }
    }
    reader.readAsText(file)
  }

  return (
    <header className="toolbar">
      <h1>CV Builder</h1>
      <label>
        Template
        <select value={template} onChange={(e) => setTemplate(e.target.value)}>
          <option value="classic">Classic</option>
          <option value="modern">Modern</option>
          <option value="sidebar">Sidebar</option>
        </select>
      </label>
      <button type="button" onClick={exportJson}>Export JSON</button>
      <label className="btn">
        Import JSON
        <input type="file" accept="application/json" hidden onChange={importJson} />
      </label>
      <button type="button" className="primary" onClick={() => window.print()}>Download PDF</button>
      {error && <span className="error">{error}</span>}
    </header>
  )
}
