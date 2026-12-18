import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import PagePlaceholder from '../components/PagePlaceholder'
import FavoriteButton from '../components/FavoriteButton'
import PropertyGallery from '../components/PropertyGallery'
import StarBorder from '../components/reactbits/StarBorder'
import SharePropertyButton from '../components/SharePropertyButton'
import WhatsAppLink from '../components/WhatsAppLink'
import { formatPrice } from '../lib/format'
import { getPropertyBySlug } from '../lib/propertiesApi'
import {
  operationLabels,
  propertyTypeLabels,
} from '../lib/propertyLabels'
import { siteConfig } from '../lib/siteConfig'
import { useDocumentTitle } from '../lib/useDocumentTitle'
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
  const [result, setResult] = useState({
    slug: null,
    property: null,
    status: 'loading',
  })
  const [reloadToken, setReloadToken] = useState(0)

  // Si el slug cambia, se considera cargando hasta recibir su resultado.
  const loadStatus = result.slug === slug ? result.status : 'loading'
  const property = result.slug === slug ? result.property : null

  useDocumentTitle(property?.title ?? 'Detalle de propiedad', {
    description:
      property?.description ||
      'Consultá los detalles de esta propiedad en venta o alquiler en Uruguay.',
    noIndex: loadStatus !== 'ready' || !property,
  })

  useEffect(() => {
    let cancelled = false

    getPropertyBySlug(slug)
      .then((data) => {
        if (cancelled) return
        setResult({ slug, property: data, status: 'ready' })
      })
      .catch(() => {
        if (cancelled) return
        setResult({ slug, property: null, status: 'error' })
      })

    return () => {
      cancelled = true
    }
  }, [slug, reloadToken])

  function retryLoad() {
    setResult({ slug, property: null, status: 'loading' })
    setReloadToken((token) => token + 1)
  }

  if (loadStatus === 'loading') {
    return (
      <PagePlaceholder
        eyebrow="Propiedad"
        title="Cargando propiedad"
        description="Estamos consultando la información más reciente."
      />
    )
  }

  if (loadStatus === 'error') {
    return (
      <PagePlaceholder
        eyebrow="Error de conexión"
        title="No pudimos cargar esta propiedad"
        description="Revisá tu conexión a internet e intentá de nuevo. La propiedad sigue guardada en la base de datos."
      >
        <button
          className="btn btn--primary"
          type="button"
          onClick={retryLoad}
        >
          Reintentar
        </button>
      </PagePlaceholder>
    )
  }

  // Solo se pueden abrir propiedades disponibles.
  if (!property) {
    return (
      <PagePlaceholder
        eyebrow="Propiedad no disponible"
        title="No encontramos esta propiedad"
        description="Puede que se haya vendido o alquilado, o que el enlace no sea correcto. En el catálogo vas a encontrar las propiedades que siguen disponibles."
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
    city,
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

          <div className="property-detail__quick-actions">
            <FavoriteButton slug={slug} title={title} />
            <SharePropertyButton slug={slug} title={title} />
            <a
              className="property-detail__map-link"
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                location && city && !location.toLocaleLowerCase().includes(city.toLocaleLowerCase())
                  ? `${location}, ${city}`
                  : location || city,
              )}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <LocationIcon />
              Ver zona en el mapa
            </a>
          </div>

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
              <StarBorder
                as={Link}
                to={`/contacto?propiedad=${slug}`}
                className="property-detail__cta"
                theme="dark"
                color="#e6b78f"
                trailColor="#b5653a"
                backgroundColor="#40251a"
                textColor="#f1ece6"
                borderColor="rgba(241, 236, 230, 0.22)"
                radius={999}
                thickness={1}
                duration={6}
                trailLength={0.26}
                glow={0.35}
                hover="lap"
              >
                Solicitar información
              </StarBorder>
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
