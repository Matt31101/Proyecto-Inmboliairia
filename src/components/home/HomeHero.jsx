import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowDown, ArrowRight } from '../Icons'
import DotWordmark from '../DotWordmark'
import StarBorder from '../reactbits/StarBorder'
import { publicUrl } from '../../lib/publicUrl'
import { propertyTypeOptions } from '../../lib/propertyLabels'
import './HomeHero.css'

const operations = [
  { value: 'todas', label: 'Todas' },
  { value: 'venta', label: 'Comprar' },
  { value: 'alquiler', label: 'Alquilar' },
]

function ChevronDown() {
  return (
    <svg
      className="home-search__chevron"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="m6 9 6 6 6-6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function HomeHero({ zones = [] }) {
  const navigate = useNavigate()
  const heroRef = useRef(null)
  const [operation, setOperation] = useState('todas')
  const [area, setArea] = useState('todas')
  const [propertyType, setPropertyType] = useState('todos')

  useEffect(() => {
    const node = heroRef.current
    if (!node) return undefined

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)')
    let frame = 0
    let last = 0
    let x = 0
    let y = 0
    let targetX = 0
    let targetY = 0
    let pointerX = 0
    let pointerY = 0
    let hasTarget = false
    let heroRect = null

    const write = () => {
      node.style.setProperty('--hero-x', x.toFixed(3))
      node.style.setProperty('--hero-y', y.toFixed(3))
    }

    const step = (now) => {
      frame = 0
      if (reduceMotion.matches) return
      if (hasTarget) {
        hasTarget = false
        if (!heroRect) heroRect = node.getBoundingClientRect()
        const rect = heroRect
        if (rect.width && rect.height) {
          targetX = Math.max(-1, Math.min(1, ((pointerX - rect.left) / rect.width - 0.5) * 2))
          targetY = Math.max(-1, Math.min(1, ((pointerY - rect.top) / rect.height - 0.5) * 2))
        }
      }
      const dt = last ? Math.min(0.05, Math.max(0.001, (now - last) / 1000)) : 1 / 60
      last = now
      const follow = 1 - Math.exp(-dt / 0.12)
      x += (targetX - x) * follow
      y += (targetY - y) * follow
      if (Math.abs(targetX - x) + Math.abs(targetY - y) < 0.002) {
        x = targetX
        y = targetY
        write()
        last = 0
        return
      }
      write()
      frame = requestAnimationFrame(step)
    }

    const wake = () => {
      if (frame || reduceMotion.matches || !finePointer.matches) return
      last = 0
      frame = requestAnimationFrame(step)
    }

    const onMove = (event) => {
      if (reduceMotion.matches || !finePointer.matches) return
      pointerX = event.clientX
      pointerY = event.clientY
      hasTarget = true
      wake()
    }

    const onLeave = () => {
      targetX = 0
      targetY = 0
      wake()
    }

    const onModeChange = () => {
      if (reduceMotion.matches || !finePointer.matches) {
        if (frame) cancelAnimationFrame(frame)
        frame = 0
        last = 0
        hasTarget = false
        targetX = 0
        targetY = 0
        x = 0
        y = 0
        write()
      } else {
        wake()
      }
    }

    const invalidateRect = () => {
      heroRect = null
    }

    node.addEventListener('pointermove', onMove, { passive: true })
    node.addEventListener('pointerleave', onLeave)
    window.addEventListener('scroll', invalidateRect, { passive: true })
    window.addEventListener('resize', invalidateRect)
    reduceMotion.addEventListener?.('change', onModeChange)
    finePointer.addEventListener?.('change', onModeChange)

    return () => {
      if (frame) cancelAnimationFrame(frame)
      node.removeEventListener('pointermove', onMove)
      node.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('scroll', invalidateRect)
      window.removeEventListener('resize', invalidateRect)
      reduceMotion.removeEventListener?.('change', onModeChange)
      finePointer.removeEventListener?.('change', onModeChange)
    }
  }, [])

  function handleSearch(event) {
    event.preventDefault()

    const params = new URLSearchParams()
    if (operation !== 'todas') params.set('operacion', operation)
    if (area !== 'todas') params.set('zona', area)
    if (propertyType !== 'todos') params.set('tipo', propertyType)

    const query = params.toString()
    navigate(`/propiedades${query ? `?${query}` : ''}`)
  }

  return (
    <>
      <section
        ref={heroRef}
        className="hero"
        data-header-tone="dark"
        aria-label="Presentación y búsqueda de propiedades"
      >
        <div className="hero__media" aria-hidden="true">
          <picture className="hero__picture">
            <source srcSet={publicUrl('/images/casa-jardin.webp')} type="image/webp" />
            <img
              src={publicUrl('/images/casa-jardin.jpg')}
              alt=""
              width="1600"
              height="1067"
              fetchPriority="high"
            />
          </picture>
        </div>
        <div className="hero__shade" aria-hidden="true" />
        <div className="hero__glow" aria-hidden="true" />

        <div className="container hero__inner">
          <ul className="hero__labels" aria-label="La inmobiliaria en breve">
            <li>/Venta y alquiler</li>
            <li>/Propiedades seleccionadas</li>
            <li>/Uruguay</li>
          </ul>

          <div className="hero__stage">
            <h1 className="hero__display">
              <span className="sr-only">Encontrá tu hogar</span>
              <DotWordmark
                text={'Encontrá\nTu hogar'}
                className="hero__wordmark"
                color="#f1ece6"
                maxFontSize={196}
                uniform
                align="split"
              />
            </h1>

            <div className="hero__foot">
              <p className="hero__sub">
                Venta y alquiler de propiedades seleccionadas. Asesoramiento directo,
                visitas coordinadas y acompañamiento hasta la firma.
              </p>
              <a className="hero__scroll" href="#buscador">
                Buscar propiedades
                <ArrowDown size={17} />
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="hero-search" id="buscador" data-header-tone="light">
        <div className="container">
          <form
            className="home-search"
            role="search"
            aria-label="Buscar propiedades"
            onSubmit={handleSearch}
          >
            <div className="home-search__field">
              <label htmlFor="search-operation">Operación</label>
              <div className="home-search__control">
                <select
                  id="search-operation"
                  value={operation}
                  onChange={(event) => setOperation(event.target.value)}
                >
                  {operations.map((item) => (
                    <option key={item.value} value={item.value}>
                      {item.label}
                    </option>
                  ))}
                </select>
                <ChevronDown />
              </div>
            </div>

            <div className="home-search__field">
              <label htmlFor="search-area">Zona</label>
              <div className="home-search__control">
                <select
                  id="search-area"
                  value={area}
                  onChange={(event) => setArea(event.target.value)}
                >
                  <option value="todas">Todas las zonas</option>
                  {zones.map((zone) => (
                    <option key={zone.name} value={zone.name}>
                      {zone.name}
                    </option>
                  ))}
                </select>
                <ChevronDown />
              </div>
            </div>

            <div className="home-search__field">
              <label htmlFor="search-type">Tipo</label>
              <div className="home-search__control">
                <select
                  id="search-type"
                  value={propertyType}
                  onChange={(event) => setPropertyType(event.target.value)}
                >
                  <option value="todos">Cualquier tipo</option>
                  {propertyTypeOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <ChevronDown />
              </div>
            </div>

            <StarBorder
              as="button"
              type="submit"
              className="home-search__submit"
              theme="dark"
              color="#edc199"
              trailColor="#b5653a"
              backgroundColor="#40251a"
              textColor="#f1ece6"
              borderColor="rgba(241, 236, 230, 0.22)"
              radius={999}
              thickness={1}
              duration={5}
              trailLength={0.28}
              glow={0.4}
              hover="lap"
            >
              Buscar
              <ArrowRight size={18} />
            </StarBorder>
          </form>
        </div>
      </div>
    </>
  )
}

export default HomeHero
