import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import DataError from '../components/DataError'
import PropertyCard from '../components/PropertyCard'
import Reveal from '../components/Reveal'
import {
  FAVORITE_SLUGS_KEY,
  isFavoriteSlug,
  isSavedSearch,
  SAVED_SEARCHES_KEY,
  useBrowserList,
} from '../lib/browserPreferences'
import { getAvailableProperties } from '../lib/propertiesApi'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import './SavedItemsPage.css'

function SavedItemsPage() {
  useDocumentTitle('Mis guardados', {
    description: 'Volvé a tus propiedades favoritas y búsquedas guardadas.',
    noIndex: true,
  })
  const favorites = useBrowserList(FAVORITE_SLUGS_KEY, isFavoriteSlug)
  const searches = useBrowserList(SAVED_SEARCHES_KEY, isSavedSearch)
  const [properties, setProperties] = useState([])
  const [loadStatus, setLoadStatus] = useState('loading')

  useEffect(() => {
    let cancelled = false
    getAvailableProperties()
      .then((data) => {
        if (cancelled) return
        setProperties(data)
        setLoadStatus('ready')
      })
      .catch(() => {
        if (cancelled) return
        setLoadStatus('error')
      })
    return () => {
      cancelled = true
    }
  }, [])

  const savedProperties = properties.filter((property) =>
    favorites.items.includes(property.slug),
  )

  function removeSearch(query) {
    searches.update((current) => current.filter((item) => item.query !== query))
  }

  return (
    <section className="saved-page">
      <div className="container">
        <Reveal className="saved-page__header">
          <p className="eyebrow">Tu selección</p>
          <h1>Lo que guardaste</h1>
          <p>Estas propiedades y búsquedas quedan guardadas en este navegador.</p>
        </Reveal>

        <section className="saved-page__section" aria-labelledby="favoritos-title">
          <Reveal className="saved-page__section-head">
            <div>
              <p className="eyebrow">Propiedades</p>
              <h2 id="favoritos-title">Favoritos</h2>
            </div>
            <span>{savedProperties.length}</span>
          </Reveal>

          {!favorites.available ? (
            <p className="saved-page__notice" role="status">
              No pudimos leer tus favoritos. Los datos guardados se mantienen intactos.
            </p>
          ) : null}

          {loadStatus === 'loading' ? (
            <p className="saved-page__notice" role="status">Cargando propiedades guardadas…</p>
          ) : null}
          {loadStatus === 'error' ? (
            <DataError
              title="No pudimos cargar tus propiedades"
              description="Revisá tu conexión e intentá de nuevo desde el catálogo."
            />
          ) : null}
          {loadStatus === 'ready' && savedProperties.length > 0 ? (
            <div className="property-grid saved-page__grid">
              {savedProperties.map((property, index) => (
                <Reveal key={property.slug} delay={(index % 3) * 90}>
                  <PropertyCard property={property} index={index} />
                </Reveal>
              ))}
            </div>
          ) : null}
          {loadStatus === 'ready' && savedProperties.length === 0 ? (
            <div className="saved-page__empty">
              <p>Todavía no guardaste propiedades.</p>
              <Link className="btn btn--ghost" to="/propiedades">Explorar propiedades</Link>
            </div>
          ) : null}
        </section>

        <section className="saved-page__section" aria-labelledby="busquedas-title">
          <Reveal className="saved-page__section-head">
            <div>
              <p className="eyebrow">Filtros</p>
              <h2 id="busquedas-title">Búsquedas guardadas</h2>
            </div>
            <span>{searches.items.length}</span>
          </Reveal>

          {!searches.available ? (
            <p className="saved-page__notice" role="status">
              No pudimos leer tus búsquedas. Los datos guardados se mantienen intactos.
            </p>
          ) : null}

          {searches.items.length ? (
            <ul className="saved-search-list">
              {searches.items.map((search) => (
                <li className="saved-search" key={search.query}>
                  <Link to={`/propiedades?${search.query}`}>
                    <span>{search.label}</span>
                    <span aria-hidden="true">Abrir</span>
                  </Link>
                  <button
                    type="button"
                    className="saved-search__remove"
                    disabled={!searches.available}
                    onClick={() => removeSearch(search.query)}
                  >
                    Quitar
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="saved-page__empty">
              <p>No guardaste búsquedas todavía.</p>
              <Link className="btn btn--ghost" to="/propiedades">Buscar propiedades</Link>
            </div>
          )}
        </section>

      </div>
    </section>
  )
}

export default SavedItemsPage
