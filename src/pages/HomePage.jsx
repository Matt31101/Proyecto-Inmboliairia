import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import DataError from '../components/DataError'
import PropertyCard from '../components/PropertyCard'
import PropertyGridSkeleton from '../components/PropertyGridSkeleton'
import WhatsAppLink from '../components/WhatsAppLink'
import { getFeaturedProperties } from '../lib/propertiesApi'
import './HomePage.css'

function HomePage() {
  const [featured, setFeatured] = useState([])
  const [featuredStatus, setFeaturedStatus] = useState('loading')
  const [reloadToken, setReloadToken] = useState(0)

  useEffect(() => {
    let cancelled = false

    getFeaturedProperties()
      .then((data) => {
        if (cancelled) return
        setFeatured(data)
        setFeaturedStatus('ready')
      })
      .catch(() => {
        if (cancelled) return
        setFeaturedStatus('error')
      })

    return () => {
      cancelled = true
    }
  }, [reloadToken])

  function retryFeatured() {
    setFeaturedStatus('loading')
    setReloadToken((token) => token + 1)
  }

  return (
    <>
      <section className="hero">
        <div className="hero__media" aria-hidden="true">
          <img
            src="/images/hero.jpg"
            alt=""
            width="1600"
            height="900"
            fetchPriority="high"
            decoding="async"
          />
        </div>

        <div className="container hero__content">
          <p className="eyebrow eyebrow--light">
            Compra y alquiler de propiedades
          </p>
          <h1>Un lugar que se sienta como casa.</h1>
          <p className="hero__lead">
            Descubre propiedades seleccionadas, con información clara y
            acompañamiento directo para tomar la mejor decisión.
          </p>

          <div className="hero__actions">
            <Link className="btn btn--primary" to="/propiedades">
              Ver propiedades
            </Link>
            <WhatsAppLink
              className="btn btn--ghost-light"
              message="Hola, me gustaría recibir información sobre una propiedad."
            >
              Hablar por WhatsApp
            </WhatsAppLink>
          </div>
        </div>
      </section>

      <section className="section" id="destacadas">
        <div className="container">
          <header className="section__header">
            <div>
              <p className="eyebrow">Selección</p>
              <h2>Propiedades destacadas</h2>
            </div>
            <Link className="section__link" to="/propiedades">
              Ver todas <span aria-hidden="true">→</span>
            </Link>
          </header>

          {featuredStatus === 'loading' && (
            <PropertyGridSkeleton count={3} />
          )}

          {featuredStatus === 'error' && (
            <DataError
              title="No pudimos cargar las propiedades destacadas"
              description="Revisa tu conexión a internet e inténtalo de nuevo."
              onRetry={retryFeatured}
            />
          )}

          {featuredStatus === 'ready' && featured.length > 0 && (
            <div className="property-grid">
              {featured.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          )}

          {featuredStatus === 'ready' && featured.length === 0 && (
            <p className="section__empty">
              Pronto publicaremos propiedades destacadas.{' '}
              <Link to="/propiedades">Ver el catálogo completo</Link>.
            </p>
          )}
        </div>
      </section>

      <section className="section section--muted">
        <div className="container values">
          <div className="values__intro">
            <p className="eyebrow">Cómo trabajamos</p>
            <h2>Buscar propiedad no debería ser complicado.</h2>
            <p>
              Te mostramos la información esencial sin ruido y te acompañamos
              cuando quieras dar el siguiente paso.
            </p>
          </div>

          <ul className="values__list">
            <li className="values__item">
              <h3>Información clara</h3>
              <p>
                Fotografías, precio y características en una ficha fácil de
                leer.
              </p>
            </li>
            <li className="values__item">
              <h3>Atención directa</h3>
              <p>
                Hablas con una persona, sin formularios interminables ni
                respuestas automáticas.
              </p>
            </li>
            <li className="values__item">
              <h3>Contacto a tu ritmo</h3>
              <p>
                Puedes consultar por WhatsApp o dejar tus datos; te respondemos
                lo antes posible.
              </p>
            </li>
          </ul>
        </div>
      </section>

      <section className="contact-band" id="contacto">
        <div className="container contact-band__inner">
          <div>
            <p className="eyebrow eyebrow--light">Contacto</p>
            <h2>¿Buscas comprar, vender o alquilar?</h2>
            <p className="contact-band__text">
              Cuéntanos qué necesitas y te ayudamos a dar el primer paso.
            </p>
          </div>

          <div className="contact-band__actions">
            <WhatsAppLink message="Hola, me gustaría recibir asesoramiento sobre una propiedad.">
              Escribir por WhatsApp
            </WhatsAppLink>
            <Link className="btn btn--ghost-light" to="/contacto">
              Enviar consulta
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

export default HomePage
