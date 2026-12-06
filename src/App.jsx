import { useState } from 'react'
import { useCV, useTemplate } from './store.js'
import Toolbar from './components/Toolbar.jsx'
import Editor from './components/Editor.jsx'
import Preview from './components/Preview.jsx'

export default function App() {
  const [cv, setCV] = useCV()
  const [template, setTemplate] = useTemplate()
  // Only matters on narrow screens, where editor and preview can't sit side by side.
  const [view, setView] = useState('edit')
  return (
    <div className="app">
      <Toolbar cv={cv} setCV={setCV} template={template} setTemplate={setTemplate} />
      <nav className="view-switch" aria-label="Screen">
        <button type="button" aria-pressed={view === 'edit'} onClick={() => setView('edit')}>Edit</button>
        <button type="button" aria-pressed={view === 'preview'} onClick={() => setView('preview')}>Preview</button>
      </nav>
      <main className="workspace" data-view={view}>
        <Editor cv={cv} setCV={setCV} />
        <Preview cv={cv} template={template} />
      </main>
    </div>
  )
}
