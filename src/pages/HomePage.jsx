import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import DataError from '../components/DataError'
import PropertyGridSkeleton from '../components/PropertyGridSkeleton'
import HomeBackground from '../components/home/HomeBackground'
import HomeContact from '../components/home/HomeContact'
import HomeEditorial from '../components/home/HomeEditorial'
import HomeFaq from '../components/home/HomeFaq'
import HomeHero from '../components/home/HomeHero'
import HomeIntro from '../components/home/HomeIntro'
import HomeProcess from '../components/home/HomeProcess'
import HomeProperties from '../components/home/HomeProperties'
import HomeTestimonials from '../components/home/HomeTestimonials'
import HomeZones from '../components/home/HomeZones'
import { buildZones } from '../data/siteContent'
import { getAvailableProperties } from '../lib/propertiesApi'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import './HomePage.css'

const fallbackGallery = [
  { src: '/images/casa-jardin.jpg', alt: 'Casa moderna iluminada al atardecer' },
  { src: '/images/piso-salon.jpg', alt: 'Living luminoso con sillón rojo' },
  { src: '/images/villa-piscina.jpg', alt: 'Villa con piscina y jardín' },
  { src: '/images/apartamento.jpg', alt: 'Interior de apartamento luminoso' },
  { src: '/images/casa-blanca.jpg', alt: 'Casa blanca con piscina' },
]

function HomePage() {
  useDocumentTitle('')
  const navigate = useNavigate()
  const [properties, setProperties] = useState([])
  const [status, setStatus] = useState('loading')
  const [reloadToken, setReloadToken] = useState(0)

  useEffect(() => {
    let cancelled = false

    getAvailableProperties()
      .then((available) => {
        if (cancelled) return
        setProperties(available)
        setStatus('ready')
      })
      .catch(() => {
        if (cancelled) return
        setStatus('error')
      })

    return () => {
      cancelled = true
    }
  }, [reloadToken])

  function retryLoad() {
    setStatus('loading')
    setReloadToken((token) => token + 1)
  }

  const zones = useMemo(() => buildZones(properties), [properties])
  const cityCount = new Set(properties.map((property) => property.city).filter(Boolean)).size

  const stats = useMemo(
    () => [
      {
        value: properties.length ? String(properties.length) : '—',
        label: 'Propiedades activas',
      },
      {
        value: cityCount ? String(cityCount) : '—',
        label: 'Ciudades',
      },
      { value: '24 h', label: 'Respuesta máxima' },
    ],
    [properties.length, cityCount],
  )

  const galleryImages = useMemo(() => {
    const seen = new Set()
    const fromProperties = []
    properties.forEach((property) => {
      if (!property.image || seen.has(property.image)) return
      seen.add(property.image)
      fromProperties.push({ src: property.image, alt: property.title })
    })
    return fromProperties.length >= 4 ? fromProperties.slice(0, 6) : fallbackGallery
  }, [properties])

  function goToZone(zoneName) {
    navigate(`/propiedades?zona=${encodeURIComponent(zoneName)}`)
  }

  return (
    <div className="home">
      <HomeBackground />
      <HomeHero zones={zones} />

      {status === 'error' && (
        <section className="home-section home-status" data-header-tone="light">
          <div className="container">
            <DataError
              title="No pudimos cargar las propiedades"
              description="Revisá tu conexión a internet e intentá de nuevo. El resto del sitio sigue disponible."
              onRetry={retryLoad}
            />
          </div>
        </section>
      )}

      {status === 'loading' && (
        <section
          className="home-section home-status"
          data-header-tone="light"
          aria-busy="true"
          aria-label="Cargando propiedades"
        >
          <div className="container">
            <PropertyGridSkeleton count={3} />
          </div>
        </section>
      )}

      {status === 'ready' && (
        <>
          <HomeIntro stats={stats} images={galleryImages} />
          <HomeProperties properties={properties} />
          <HomeZones
            zones={zones}
            properties={properties}
            total={properties.length}
            onSelect={goToZone}
          />
          <HomeProcess />
          <HomeTestimonials />
          <HomeFaq />
          <HomeContact />
          <HomeEditorial />
        </>
      )}
    </div>
  )
}

export default HomePage
