import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import './Breadcrumb.css'

/**
 * Accessible breadcrumb trail. `items` is an array of { label, to };
 * the last item is the current page and is rendered without a link.
 */
function Breadcrumb({ items }) {
  return (
    <nav aria-label="Breadcrumb" className="crumbs">
      <ol>
        {items.map(({ label, to }, index) => {
          const isLast = index === items.length - 1
          return (
            <li key={label} aria-current={isLast ? 'page' : undefined}>
              {isLast ? label : <Link to={to}>{label}</Link>}
              {!isLast && <ChevronRight aria-hidden="true" size={14} className="crumbs__sep" />}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

export default Breadcrumb
