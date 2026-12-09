import './AuroraBackground.css'
import Aurora from './reactbits/Aurora'

/**
 * Fondo hero con el componente Aurora de React Bits.
 * Colores alineados con la identidad verde de la inmobiliaria.
 */
function AuroraBackground() {
  return (
    <Aurora
      colorStops={['#7dd9c4', '#1f6a58', '#b9f0dd']}
      amplitude={1.0}
      blend={0.55}
      speed={0.8}
      glow={1.1}
      brightness={0.95}
      layers={3}
      mobileScale={0.7}
      reduceMotion="respect-user"
      className="hero-aurora"
    />
  )
}

export default AuroraBackground
