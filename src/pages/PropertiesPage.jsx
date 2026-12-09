import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import DataError from '../components/DataError'
import PropertyCard from '../components/PropertyCard'
import PropertyFilters from '../components/PropertyFilters'
import PropertyGridSkeleton from '../components/PropertyGridSkeleton'
import Reveal from '../components/Reveal'
import ShinyText from '../components/reactbits/ShinyText'
import {
  FAVORITE_SLUGS_KEY,
  isFavoriteSlug,
  isSavedSearch,
  SAVED_SEARCHES_KEY,
  useBrowserList,
} from '../lib/browserPreferences'
import { getAvailableProperties } from '../lib/propertiesApi'
import { operationLabels, propertyTypeLabels } from '../lib/propertyLabels'
import {
  filterAndSortProperties,
  hasActiveFilters,
  initialFilters,
  readFiltersFromParams,
  writeFiltersToParams,
} from '../lib/propertyCatalog'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import './PropertiesPage.css'

function PropertiesPage() {
  useDocumentTitle('Catálogo de propiedades', {
    description:
      'Explorá casas y apartamentos disponibles para comprar o alquilar en Uruguay. Filtrá por zona, tipo, dormitorios y precio.',
  })
  const [searchParams, setSearchParams] = useSearchParams()
  const paramsKey = searchParams.toString()
  const [syncedParamsKey, setSyncedParamsKey] = useState(paramsKey)
  const [filters, setFilters] = useState(() => readFiltersFromParams(searchParams))
  const [properties, setProperties] = useState([])
  const [loadStatus, setLoadStatus] = useState('loading')
  const [reloadToken, setReloadToken] = useState(0)
  const favorites = useBrowserList(FAVORITE_SLUGS_KEY, isFavoriteSlug)
  const savedSearches = useBrowserList(SAVED_SEARCHES_KEY, isSavedSearch)
  const [saveMessage, setSaveMessage] = useState('')

  // Si se llega desde otra página con nuevos parámetros en la URL
  // (por ejemplo /propiedades?zona=Pocitos), sincronizamos los filtros.
  if (syncedParamsKey !== paramsKey) {
    setSyncedParamsKey(paramsKey)
    setFilters(readFiltersFromParams(new URLSearchParams(paramsKey)))
  }

  // Carga las propiedades desde Supabase al entrar en el catálogo.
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
  }, [reloadToken])

  function retryLoad() {
    setLoadStatus('loading')
    setReloadToken((token) => token + 1)
  }

  // Un único manejador para todos los campos del formulario.
  function handleFilterChange(event) {
    const { name, value } = event.target
    setFilters((current) => ({ ...current, [name]: value }))
  }

  function resetFilters() {
    setFilters(initialFilters)
    setSearchParams({}, { replace: true })
  }

  const hasFilters = hasActiveFilters(filters)
  const serializedSearch = writeFiltersToParams(filters).toString()

  function saveCurrentSearch() {
    if (!hasFilters) return
    if (!savedSearches.available) {
      setSaveMessage('No se pueden guardar búsquedas en este navegador.')
      return
    }
    if (savedSearches.items.some((item) => item.query === serializedSearch)) {
      setSaveMessage('Esta búsqueda ya está guardada.')
      return
    }

    const label = [
      filters.query.trim(),
      filters.operation !== 'todas' ? operationLabels[filters.operation] : '',
      filters.propertyType !== 'todos' ? propertyTypeLabels[filters.propertyType] : '',
      filters.bedrooms ? `${filters.bedrooms}+ dormitorios` : '',
      filters.minPrice ? `desde ${filters.minPrice}` : '',
      filters.maxPrice ? `hasta ${filters.maxPrice}` : '',
      filters.sort !== 'recientes' ? filters.sort.replaceAll('-', ' ') : '',
    ]
      .filter(Boolean)
      .join(' · ')

    const saved = savedSearches.update((current) => [
      ...current,
      { label: label || 'Búsqueda personalizada', query: serializedSearch },
    ])
    setSaveMessage(saved ? 'Búsqueda guardada en este navegador.' : 'No se pudo guardar la búsqueda.')
  }

  /**
   * useMemo evita recalcular la lista en cada render.
   * Solo se recalcula cuando cambian los filtros.
   */
  const results = useMemo(
    () => filterAndSortProperties(properties, filters),
    [filters, properties],
  )

  return (
    <section className="catalog">
      <div className="container">
        <Reveal as="header" className="catalog__header">
          <p className="eyebrow">
            <ShinyText
              text="Catálogo"
              color="#a9c7b4"
              shineColor="#ffffff"
              speed={3}
              shineWidth={60}
            />
          </p>
          <h1>Encontrá tu próxima propiedad</h1>
          <p className="catalog__lead">
            Explorá las propiedades disponibles y filtrá por operación, tipo,
            dormitorios o precio para acotar la búsqueda. Los precios se
            muestran en la moneda de cada publicación.
          </p>
        </Reveal>

        <Reveal className="catalog__filter-block" delay={80}>
          <PropertyFilters
            filters={filters}
            onChange={handleFilterChange}
            onReset={resetFilters}
            hasFilters={hasFilters}
            resultCount={results.length}
            totalCount={properties.length}
            isLoading={loadStatus === 'loading'}
          />
          <div className="catalog__saved-actions">
            <button
              className="btn btn--ghost"
              type="button"
              disabled={!hasFilters || !savedSearches.available}
              onClick={saveCurrentSearch}
            >
              Guardar búsqueda
            </button>
            <Link className="catalog__saved-link" to="/guardados">
              Mis guardados ({favorites.items.length} favoritos · {savedSearches.items.length} búsquedas)
            </Link>
          </div>
          <p className="catalog__saved-status" role="status" aria-live="polite">
            {saveMessage}
          </p>
        </Reveal>

        {loadStatus === 'loading' && (
          <div className="catalog__grid">
            <PropertyGridSkeleton count={6} />
          </div>
        )}

        {loadStatus === 'error' && (
          <DataError
            title="No pudimos cargar el catálogo"
            description="Revisa tu conexión a internet e inténtalo de nuevo. Las propiedades siguen guardadas en la base de datos."
            onRetry={retryLoad}
          />
        )}

        {loadStatus === 'ready' && results.length > 0 && (
          <div className="property-grid catalog__grid">
            {results.map((property, index) => (
              <Reveal key={property.id} delay={(index % 3) * 90}>
                <PropertyCard property={property} index={index} />
              </Reveal>
            ))}
          </div>
        )}

        {loadStatus === 'ready' && results.length === 0 && (
          <div className="catalog__empty">
            <h2>No encontramos propiedades con esos filtros</h2>
            <p>
              Probá ampliar el rango de precio, cambiar la operación o
              eliminar algún filtro.
            </p>
            <button
              className="btn btn--primary"
              type="button"
              onClick={resetFilters}
            >
              Limpiar filtros
            </button>
          </div>
        )}
      </div>
    </section>
  )
}

export default PropertiesPage
