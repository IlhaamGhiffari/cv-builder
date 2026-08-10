import { describe, it, expect } from 'vitest'
import { renderToString } from 'react-dom/server'
import { sampleCV } from './cv.js'
import ClassicTemplate from './components/templates/ClassicTemplate.jsx'
import ModernTemplate from './components/templates/ModernTemplate.jsx'
import SidebarTemplate from './components/templates/SidebarTemplate.jsx'

describe('templates', () => {
  const cv = sampleCV()
  for (const [name, T] of [['classic', ClassicTemplate], ['modern', ModernTemplate], ['sidebar', SidebarTemplate]]) {
    it(`${name} renders the sample CV`, () => {
      const html = renderToString(<T cv={cv} />)
      expect(html).toContain('Alex Morgan')
      expect(html.length).toBeGreaterThan(100)
    })
  }
})
