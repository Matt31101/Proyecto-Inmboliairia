import './PropertyGridSkeleton.css'

function PropertyGridSkeleton({ count = 3 }) {
  return (
    <>
      <p className="visually-hidden" role="status">
        Cargando propiedades…
      </p>

      <div className="property-grid" aria-hidden="true">
        {Array.from({ length: count }, (_, index) => (
          <div className="property-skeleton" key={index}>
            <div className="property-skeleton__media" />
            <div className="property-skeleton__body">
              <span className="property-skeleton__line property-skeleton__line--price" />
              <span className="property-skeleton__line property-skeleton__line--title" />
              <span className="property-skeleton__line property-skeleton__line--text" />
              <span className="property-skeleton__line property-skeleton__line--short" />
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

export default PropertyGridSkeleton
