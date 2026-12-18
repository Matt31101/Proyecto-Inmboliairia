import { useEffect, useRef } from 'react'
import DotGrid from './reactbits/DotGrid'
import './SiteBackground.css'

/**
 * Fondo interactivo compartido por todas las páginas públicas:
 * trama de puntos WebGL que reacciona al puntero y un halo cálido que lo sigue.
 */
function SiteBackground() {
  const layerRef = useRef(null)

  useEffect(() => {
    const node = layerRef.current
    if (!node) return undefined

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    let x = 50
    let y = 38

    const apply = () => {
      frame = 0
      node.style.setProperty('--spot-x', `${x.toFixed(2)}%`)
      node.style.setProperty('--spot-y', `${y.toFixed(2)}%`)
    }

    const onMove = (event) => {
      if (reduceMotion.matches || event.pointerType === 'touch') return
      x = (event.clientX / window.innerWidth) * 100
      y = (event.clientY / window.innerHeight) * 100
      if (!frame) frame = requestAnimationFrame(apply)
    }

    window.addEventListener('pointermove', onMove, { passive: true })

    return () => {
      if (frame) cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  return (
    <div className="site-background" ref={layerRef} aria-hidden="true">
      <div className="site-background__spot" />
      <DotGrid
        dotSize={3}
        gap={29}
        baseColor="#cdbda9"
        activeColor="#b5653a"
        proximity={210}
        strength={0.95}
        bounce={0.55}
        tension={0.42}
        returnDuration={0.9}
        shockRadius={360}
        shockStrength={5}
        swell={0.8}
        stretch={0.5}
        glow={0.5}
        shape="circle"
        fade={0.18}
        opacity={0.9}
        intro={false}
        mouseInteraction
        clickShock
      />
    </div>
  )
}

export default SiteBackground
