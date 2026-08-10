import ClassicTemplate from './templates/ClassicTemplate.jsx'
import ModernTemplate from './templates/ModernTemplate.jsx'
import SidebarTemplate from './templates/SidebarTemplate.jsx'

const MAP = { classic: ClassicTemplate, modern: ModernTemplate, sidebar: SidebarTemplate }

export default function Preview({ cv, template }) {
  const T = MAP[template] || ClassicTemplate
  return (
    <div className="preview">
      <div className="cv-page">
        <T cv={cv} />
      </div>
    </div>
  )
}
