import { Link, useParams } from 'react-router-dom'
import PagePlaceholder from '../components/PagePlaceholder'
import PropertyGallery from '../components/PropertyGallery'
import WhatsAppLink from '../components/WhatsAppLink'
import { availableProperties } from '../data/properties'
import { formatPrice } from '../lib/format'
import {
  operationLabels,
  propertyTypeLabels,
} from '../lib/propertyLabels'
import { siteConfig } from '../lib/siteConfig'
import './PropertyDetailPage.css'

function LocationIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M12 21s7-5.1 7-11a7 7 0 1 0-14 0c0 5.9 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  )
}

function PropertyDetailPage() {
  const { slug } = useParams()

  // Solo se pueden abrir propiedades disponibles.
  const property = availableProperties.find((item) => item.slug === slug)

  if (!property) {
    return (
      <PagePlaceholder
        eyebrow="Propiedad no disponible"
        title="No encontramos esta propiedad"
        description="Puede que se haya vendido o alquilado, o que el enlace no sea correcto. En el catálogo encontrarás las propiedades que siguen disponibles."
      >
        <Link className="btn btn--primary" to="/propiedades">
          Ver propiedades disponibles
        </Link>
      </PagePlaceholder>
    )
  }

  const {
    id,
    title,
    operation,
    propertyType,
    price,
    currency,
    location,
    bedrooms,
    bathrooms,
    area,
    images,
    description,
    amenities,
  } = property

  const whatsappMessage = `Hola, me interesa la propiedad "${title}" en ${location}. ¿Podrían darme más información?`

  return (
    <article className="property-detail">
      <div className="container">
        <nav className="breadcrumb" aria-label="Ruta de navegación">
          <Link to="/">Inicio</Link>
          <span aria-hidden="true">/</span>
          <Link to="/propiedades">Propiedades</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{title}</span>
        </nav>

        <header className="property-detail__header">
          <div className="property-detail__badges">
            <span className="badge">{operationLabels[operation]}</span>
            <span className="badge badge--outline">
              {propertyTypeLabels[propertyType]}
            </span>
          </div>

          <h1>{title}</h1>

          <p className="property-detail__location">
            <LocationIcon />
            {location}
          </p>

          <ul className="property-detail__summary">
            <li>
              <strong>{bedrooms}</strong>{' '}
              {bedrooms === 1 ? 'dormitorio' : 'dormitorios'}
            </li>
            <li>
              <strong>{bathrooms}</strong>{' '}
              {bathrooms === 1 ? 'baño' : 'baños'}
            </li>
            <li>
              <strong>{area}</strong> m²
            </li>
          </ul>
        </header>

        <div className="property-detail__grid">
          <div className="property-detail__gallery">
            <PropertyGallery key={slug} images={images} title={title} />
          </div>

          <aside
            className="property-detail__aside"
            aria-label="Precio y contacto"
          >
            <p className="property-detail__price-label">Precio</p>
            <p className="property-detail__price">
              {formatPrice(price, operation, currency)}
            </p>
            <p className="property-detail__price-note">
              Precio en {siteConfig.currencyName} ({siteConfig.currency})
            </p>

            <div className="property-detail__actions">
              <WhatsAppLink message={whatsappMessage}>
                Consultar por WhatsApp
              </WhatsAppLink>
              <Link
                className="btn btn--primary"
                to={`/contacto?propiedad=${slug}`}
              >
                Solicitar información
              </Link>
            </div>

            <p className="property-detail__code">
              Código: PI-{String(id).padStart(3, '0')}
            </p>
          </aside>

          <div className="property-detail__content">
            <section aria-labelledby="descripcion">
              <h2 id="descripcion">Descripción</h2>
              <p>{description}</p>
            </section>

            <section aria-labelledby="caracteristicas">
              <h2 id="caracteristicas">Características</h2>
              <ul className="property-detail__amenities">
                {amenities.map((amenity) => (
                  <li key={amenity}>{amenity}</li>
                ))}
              </ul>
            </section>

            <Link className="property-detail__back" to="/propiedades">
              <span aria-hidden="true">←</span> Volver al catálogo
            </Link>
          </div>
        </div>
      </div>
    </article>
  )
}

export default PropertyDetailPage
