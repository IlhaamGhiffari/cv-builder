import { useEffect, useRef, useState } from 'react'
import ClassicTemplate from './templates/ClassicTemplate.jsx'
import ModernTemplate from './templates/ModernTemplate.jsx'
import SidebarTemplate from './templates/SidebarTemplate.jsx'

const MAP = { classic: ClassicTemplate, modern: ModernTemplate, sidebar: SidebarTemplate }
const PAGE_WIDTH = 816 // 8.5in at 96dpi
const GUTTER = 48

export default function Preview({ cv, template }) {
  const T = MAP[template] || ClassicTemplate
  const ref = useRef(null)
  const [scale, setScale] = useState(1)

  // Shrink the page to fit narrow screens. Uses CSS zoom (not transform) so
  // the scroll height shrinks with it; print styles reset it to 1.
  useEffect(() => {
    const el = ref.current
    if (!el || typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver(([entry]) => {
      const w = entry.contentRect.width
      setScale(Math.min(1, Math.max(0.3, (w - GUTTER) / PAGE_WIDTH)))
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  return (
    <div className="preview" ref={ref}>
      <div className="cv-page" style={{ '--page-zoom': scale }}>
        <T cv={cv} />
      </div>
    </div>
  )
}
