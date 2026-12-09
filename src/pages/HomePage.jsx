import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import DataError from '../components/DataError'
import Marquee from '../components/Marquee'
import PropertyGridSkeleton from '../components/PropertyGridSkeleton'
import HomeContact from '../components/home/HomeContact'
import HomeEditorial from '../components/home/HomeEditorial'
import HomeHero from '../components/home/HomeHero'
import HomeProcess from '../components/home/HomeProcess'
import HomeProperties from '../components/home/HomeProperties'
import HomeTestimonials from '../components/home/HomeTestimonials'
import HomeZones from '../components/home/HomeZones'
import { buildZones } from '../data/siteContent'
import {
  getAvailableProperties,
  getFeaturedProperties,
} from '../lib/propertiesApi'
import { useDocumentTitle } from '../lib/useDocumentTitle'

const defaultMarquee = [
  'Montevideo',
  'Punta del Este',
  'Ciudad de la Costa',
  'Pocitos',
  'Carrasco',
  'Malvín',
]

function HomePage() {
  useDocumentTitle('')
  const navigate = useNavigate()
  const [properties, setProperties] = useState([])
  const [featured, setFeatured] = useState([])
  const [status, setStatus] = useState('loading')
  const [reloadToken, setReloadToken] = useState(0)

  useEffect(() => {
    let cancelled = false

    Promise.all([getAvailableProperties(), getFeaturedProperties()])
      .then(([available, highlighted]) => {
        if (cancelled) return
        setProperties(available)
        setFeatured(highlighted)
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

  const marqueeItems = useMemo(() => {
    const items = [
      ...zones.map((zone) => zone.name),
      ...properties.map((property) => property.city).filter(Boolean),
    ]

    return [...new Set(items)].length ? [...new Set(items)] : defaultMarquee
  }, [properties, zones])

  const heroProperty = featured[0] ?? properties[0] ?? null
  const cityCount = new Set(properties.map((property) => property.city).filter(Boolean)).size

  const stats = [
    { value: properties.length ? String(properties.length) : '—', label: 'Propiedades activas' },
    { value: cityCount ? String(cityCount) : '—', label: 'Ciudades' },
    { value: 'Directa', label: 'Atención' },
  ]

  function goToZone(zoneName) {
    navigate(`/propiedades?zona=${encodeURIComponent(zoneName)}`)
  }

  return (
    <>
      <HomeHero property={heroProperty} zones={zones} stats={stats} />
      <Marquee items={marqueeItems} />

      {status === 'error' && (
        <section className="section">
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
        <section className="section">
          <div className="container">
            <PropertyGridSkeleton count={3} />
          </div>
        </section>
      )}

      {status === 'ready' && (
        <>
          <HomeProperties properties={properties} />
          <HomeZones zones={zones} total={properties.length} onSelect={goToZone} />
          <HomeProcess />
          <HomeEditorial />
          <HomeTestimonials />
          <HomeContact />
        </>
      )}
    </>
  )
}

export default HomePage
