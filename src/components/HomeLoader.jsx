import { useCallback, useEffect, useState } from 'react'
import './HomeLoader.css'

const HOUSE_PATH =
  'M7.5 15.2 16 8.5l8.5 6.7V24a1 1 0 0 1-1 1h-4.6v-5.4h-5.8V25H8.5a1 1 0 0 1-1-1v-8.8Z'

/**
 * Apertura de la portada: solo la casita. Primero se dibuja su contorno
 * y después se rellena con las tres franjas de color de la marca.
 */
function HomeLoader({ onDone }) {
  const [closing, setClosing] = useState(false)
  const requestClose = useCallback(() => setClosing(true), [])

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const autoClose = window.setTimeout(requestClose, 1050)
    const onKeyDown = (event) => {
      if (event.key === 'Escape') requestClose()
    }
    window.addEventListener('keydown', onKeyDown)

    return () => {
      window.clearTimeout(autoClose)
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [requestClose])

  useEffect(() => {
    if (!closing) return undefined
    const finish = window.setTimeout(onDone, 320)
    return () => window.clearTimeout(finish)
  }, [closing, onDone])

  return (
    <div
      className={`intro-loader${closing ? ' is-closing' : ''}`}
      aria-label="Animación de carga"
    >
      <div className="intro-loader__stage" aria-hidden="true">
        <div className="intro-loader__emblem">
          <svg
            className="intro-loader__outline"
            viewBox="0 0 32 32"
            aria-hidden="true"
            focusable="false"
          >
            <path d={HOUSE_PATH} pathLength="100" />
          </svg>
          <div className="intro-loader__stripes">
            <span className="intro-loader__stripe intro-loader__stripe--a" />
            <span className="intro-loader__stripe intro-loader__stripe--b" />
            <span className="intro-loader__stripe intro-loader__stripe--c" />
          </div>
        </div>
      </div>

      <button
        type="button"
        className="intro-loader__skip"
        onClick={requestClose}
      >
        Saltar animación
      </button>
      <p className="visually-hidden" role="status">
        Cargando el sitio
      </p>
    </div>
  )
}

export default HomeLoader
