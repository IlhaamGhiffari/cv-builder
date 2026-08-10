import { useEffect, useState } from 'react'
import { KEY, TEMPLATE_IDS, loadCV, saveCV } from './cv.js'

const TEMPLATE_KEY = 'cv-builder-template'

export function useCV() {
  const [cv, setCV] = useState(() => loadCV())
  useEffect(() => {
    saveCV(cv)
  }, [cv])
  return [cv, setCV]
}

export function useTemplate() {
  const [template, setTemplate] = useState(() => {
    try {
      const t = localStorage.getItem(TEMPLATE_KEY)
      return TEMPLATE_IDS.includes(t) ? t : 'classic'
    } catch {
      return 'classic'
    }
  })
  useEffect(() => {
    try {
      localStorage.setItem(TEMPLATE_KEY, template)
    } catch {
      /* ignore */
    }
  }, [template])
  return [template, setTemplate]
}

// KEY imported so the template key coexists with the CV key in the same module namespace
export { KEY }
