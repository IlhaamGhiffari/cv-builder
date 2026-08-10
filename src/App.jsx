import { useCV, useTemplate } from './store.js'
import Toolbar from './components/Toolbar.jsx'
import Editor from './components/Editor.jsx'
import Preview from './components/Preview.jsx'

export default function App() {
  const [cv, setCV] = useCV()
  const [template, setTemplate] = useTemplate()
  return (
    <div className="app">
      <Toolbar cv={cv} setCV={setCV} template={template} setTemplate={setTemplate} />
      <main className="workspace">
        <Editor cv={cv} setCV={setCV} />
        <Preview cv={cv} template={template} />
      </main>
    </div>
  )
}
