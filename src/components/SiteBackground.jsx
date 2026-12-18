import { lazy, Suspense, useEffect, useRef } from 'react'
import './SiteBackground.css'

// El canvas WebGL se carga en su propio chunk para no demorar el primer pintado.
const DotGrid = lazy(() => import('./reactbits/DotGrid'))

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
    const initialX = window.innerWidth * 0.5
    const initialY = window.innerHeight * 0.38
    let frame = 0
    let last = 0
    let targetX = initialX
    let targetY = initialY
    let x = initialX
    let y = initialY
    let started = false

    const apply = () => {
      node.style.setProperty('--spot-x', `${x.toFixed(1)}px`)
      node.style.setProperty('--spot-y', `${y.toFixed(1)}px`)
    }

    const step = (now) => {
      frame = 0
      if (reduceMotion.matches) return
      const dt = last ? Math.min(0.05, Math.max(0.001, (now - last) / 1000)) : 1 / 60
      last = now
      const follow = 1 - Math.exp(-dt / 0.14)
      x += (targetX - x) * follow
      y += (targetY - y) * follow
      if (Math.abs(targetX - x) + Math.abs(targetY - y) < 0.4) {
        x = targetX
        y = targetY
        apply()
        last = 0
        return
      }
      apply()
      frame = requestAnimationFrame(step)
    }

    const wake = () => {
      if (frame || reduceMotion.matches) return
      last = 0
      frame = requestAnimationFrame(step)
    }

    const onMove = (event) => {
      if (reduceMotion.matches || event.pointerType === 'touch') return
      targetX = event.clientX
      targetY = event.clientY
      if (!started) {
        started = true
        x = targetX
        y = targetY
        apply()
        return
      }
      wake()
    }

    const onReduceChange = () => {
      if (reduceMotion.matches) {
        if (frame) cancelAnimationFrame(frame)
        frame = 0
      }
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    reduceMotion.addEventListener?.('change', onReduceChange)

    return () => {
      if (frame) cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
      reduceMotion.removeEventListener?.('change', onReduceChange)
    }
  }, [])

  return (
    <div className="site-background" ref={layerRef} aria-hidden="true">
      <div className="site-background__spot" />
      <Suspense fallback={null}>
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
      </Suspense>
    </div>
  )
}

export default SiteBackground
