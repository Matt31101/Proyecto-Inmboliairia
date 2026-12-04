import { Link } from 'react-router-dom'
import './PagePlaceholder.css'

function PagePlaceholder({ eyebrow, title, description, children }) {
  return (
    <section className="page-placeholder">
      <div className="container page-placeholder__content">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p>{description}</p>

        <div className="page-placeholder__actions">
          {children}
          <Link className="btn btn--ghost" to="/">
            Volver al inicio
          </Link>
        </div>
      </div>
    </section>
  )
}

export default PagePlaceholder
