import { useEffect, useRef } from 'react'
import './DotWordmark.css'

const FONT_FAMILY = "'Inter', 'Segoe UI', system-ui, sans-serif"
const TRACKING_EM = -0.05
const TAU = Math.PI * 2

const clamp = (value, min, max) => Math.min(max, Math.max(min, value))
const smoother = (t) => {
  const x = clamp(t, 0, 1)
  return x * x * (3 - 2 * x)
}

function measureLine(ctx, line, fontSize) {
  ctx.font = `700 ${fontSize}px ${FONT_FAMILY}`
  let width = 0
  for (const char of line) width += ctx.measureText(char).width
  return width + TRACKING_EM * fontSize * Math.max(0, line.length - 1)
}

function drawLine(ctx, line, x, baseline, fontSize) {
  ctx.font = `700 ${fontSize}px ${FONT_FAMILY}`
  ctx.textAlign = 'left'
  ctx.textBaseline = 'alphabetic'
  const tracking = TRACKING_EM * fontSize
  let cursor = x
  for (const char of line) {
    ctx.fillText(char, cursor, baseline)
    cursor += ctx.measureText(char).width + tracking
  }
}

/**
 * Wordmark halftone interactivo inspirado en Dotmark (KOJA Studios).
 * Dibuja el texto como una trama de puntos que se aparta y gira alrededor
 * del puntero, y vuelve elásticamente a su forma al retirarlo.
 * Con prefers-reduced-motion los puntos solo se encogen bajo el puntero.
 */
function DotWordmark({
  text,
  className = '',
  color = '#f1ece6',
  maxFontSize,
  uniform = false,
  align = 'center',
}) {
  const wrapRef = useRef(null)
  const canvasRef = useRef(null)

  useEffect(() => {
    const wrap = wrapRef.current
    const canvas = canvasRef.current
    if (!wrap || !canvas) return undefined
    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    const reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    let destroyed = false
    let scene = null
    let builtWidth = 0
    let influenceRadius = 120
    let bleed = 48
    let maxDisplacement = 44
    let raf = 0
    let buildRaf = 0
    let lastTime = 0
    let visible = true
    let wrapRect = null
    let touchReleaseTimer = 0
    let colorValue = color

    const pointer = {
      tx: 0,
      ty: 0,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      inside: false,
      touchDown: false,
      touchId: null,
      presence: 0,
      clientX: null,
      clientY: null,
    }

    function build() {
      if (destroyed) return
      const rect = wrap.getBoundingClientRect()
      wrapRect = rect
      const W = Math.max(140, Math.round(rect.width))
      builtWidth = rect.width
      colorValue = color || getComputedStyle(wrap).color || '#f1ece6'

      const rawLines = String(text ?? '')
        .trim()
        .toUpperCase()
        .split(/\n+/)
        .map((line) => line.trim())
        .filter(Boolean)
      if (!rawLines.length) return

      const narrow = W < 620
      const hasExplicitLines = rawLines.length > 1
      const lines =
        !hasExplicitLines && narrow && rawLines[0].includes(' ')
          ? rawLines[0].split(/\s+/).filter(Boolean)
          : rawLines

      const dotSize = W < 480 ? 2.05 : W < 760 ? 2.75 : W < 1100 ? 3.1 : 3.4
      const gap = W < 480 ? 0.66 : W < 760 ? 0.85 : W < 1100 ? 0.95 : 1.05
      const lineGap = W < 480 ? 7.5 : W < 760 ? 9 : 11
      const pitch = dotSize + gap
      const pad = dotSize / 2 + 2
      const targetW = W - pad * 2

      const metricsCanvas = document.createElement('canvas')
      const metrics = metricsCanvas.getContext('2d')
      if (!metrics) return
      metrics.font = `700 100px ${FONT_FAMILY}`
      const capRatio =
        (metrics.measureText('H').actualBoundingBoxAscent || 72) / 100
      const baseWidths = lines.map((line) => {
        metrics.font = `700 100px ${FONT_FAMILY}`
        let width = 0
        for (const char of line) width += metrics.measureText(char).width
        return width + TRACKING_EM * 100 * Math.max(0, line.length - 1)
      })

      const fitLimit =
        Number.isFinite(maxFontSize) && maxFontSize > 0 ? maxFontSize : Infinity
      const sharedFontSize = uniform
        ? Math.min((targetW / Math.max(...baseWidths)) * 100, fitLimit)
        : null
      const layouts = lines.map((line, index) => {
        const fontSize =
          sharedFontSize ?? Math.min((targetW / baseWidths[index]) * 100, fitLimit)
        return { line, fontSize, capHeight: capRatio * fontSize }
      })

      const topPad = pad + 1
      let cursorY = topPad
      const tops = layouts.map((layout) => {
        const top = cursorY
        cursorY += layout.capHeight + lineGap
        return top
      })
      const contentBottom = cursorY - lineGap
      const H = Math.ceil(contentBottom + pad + 1)

      const mask = document.createElement('canvas')
      mask.width = W
      mask.height = H
      const maskCtx = mask.getContext('2d', { willReadFrequently: true })
      if (!maskCtx) return
      maskCtx.fillStyle = '#ffffff'

      layouts.forEach((layout, index) => {
        const width = measureLine(maskCtx, layout.line, layout.fontSize)
        let x = pad + (targetW - width) / 2
        if (align === 'left') x = pad
        else if (align === 'right') x = targetW + pad - width
        else if (align === 'split') x = index % 2 === 0 ? pad : targetW + pad - width
        const baseline = tops[index] + layout.capHeight
        drawLine(maskCtx, layout.line, x, baseline, layout.fontSize)
      })

      const pixels = maskCtx.getImageData(0, 0, W, H).data
      const sampleAlpha = (x, y) => {
        const ix = Math.round(x)
        const iy = Math.round(y)
        if (ix < 0 || iy < 0 || ix >= W || iy >= H) return 0
        return pixels[(iy * W + ix) * 4 + 3] / 255
      }

      const cols = Math.max(1, Math.floor((W - 2 * pad) / pitch) + 1)
      const rows = Math.max(1, Math.floor((H - 2 * pad) / pitch) + 1)
      const gridW = (cols - 1) * pitch
      const gridH = (rows - 1) * pitch
      const startX = (W - gridW) / 2
      const startY = (H - gridH) / 2
      const sampleR = pitch * 0.28
      const baseRadius = dotSize / 2

      const xs = []
      const ys = []
      const radii = []

      for (let row = 0; row < rows; row += 1) {
        const y = startY + row * pitch
        for (let col = 0; col < cols; col += 1) {
          const x = startX + col * pitch
          const coverage =
            sampleAlpha(x, y) * 0.4 +
            (sampleAlpha(x + sampleR, y) +
              sampleAlpha(x - sampleR, y) +
              sampleAlpha(x, y + sampleR) +
              sampleAlpha(x, y - sampleR)) *
              0.15
          if (coverage <= 0.14) continue
          const radius = baseRadius * Math.pow(Math.min(1, coverage), 0.6)
          if (radius < 0.34) continue
          xs.push(x)
          ys.push(y)
          radii.push(radius)
        }
      }

      const count = xs.length
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      influenceRadius = Math.max(
        64,
        Math.min(152, Math.min(W * 0.34, Math.max(H * 1.7, 86))),
      )
      maxDisplacement = clamp(influenceRadius * 0.27, 22, 42)
      bleed = Math.ceil(maxDisplacement + dotSize + 6)
      const canvasW = W + bleed * 2
      const canvasH = H + bleed * 2
      canvas.width = Math.round(canvasW * dpr)
      canvas.height = Math.round(canvasH * dpr)
      canvas.style.width = `${canvasW}px`
      canvas.style.height = `${canvasH}px`
      canvas.style.left = `${-bleed}px`
      canvas.style.top = `${-bleed}px`
      wrap.style.height = `${H}px`

      scene = {
        W,
        H,
        dpr,
        bleed,
        canvasW,
        canvasH,
        count,
        restX: Float32Array.from(xs),
        restY: Float32Array.from(ys),
        x: Float32Array.from(xs),
        y: Float32Array.from(ys),
        vx: new Float32Array(count),
        vy: new Float32Array(count),
        radius: Float32Array.from(radii),
      }

      pointer.inside = false
      pointer.touchDown = false
      pointer.touchId = null
      pointer.presence = 0
      pointer.vx = 0
      pointer.vy = 0
      window.clearTimeout(touchReleaseTimer)

      draw()
      wake()
    }

    function scheduleBuild() {
      if (buildRaf || destroyed) return
      buildRaf = requestAnimationFrame(() => {
        buildRaf = 0
        const width = wrap.getBoundingClientRect().width
        if (Math.abs(width - builtWidth) > 0.75) build()
      })
    }

    function draw() {
      if (!scene) return
      const { dpr, bleed: b, canvasW, canvasH, count, x, y, radius } = scene
      const reduce = reduceQuery.matches
      const radiusShrink = reduce ? 0.82 : 0.16
      const R = influenceRadius
      const R2 = R * R
      const presence = pointer.presence

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, canvasW, canvasH)
      ctx.translate(b, b)
      ctx.fillStyle = colorValue
      ctx.beginPath()

      for (let i = 0; i < count; i += 1) {
        let r = radius[i]
        if (presence > 0.002) {
          const dx = x[i] - pointer.x
          const dy = y[i] - pointer.y
          const d2 = dx * dx + dy * dy
          if (d2 < R2) {
            const fall = smoother(1 - Math.sqrt(d2) / R) * presence
            r *= 1 - radiusShrink * fall
          }
        }
        if (r < 0.14) continue
        ctx.moveTo(x[i] + r, y[i])
        ctx.arc(x[i], y[i], r, 0, TAU)
      }
      ctx.fill()
    }

    function applyImpulse(px, py) {
      if (!scene || reduceQuery.matches) return
      const { count, x, y, vx, vy } = scene
      const R = influenceRadius * 1.06
      const R2 = R * R
      for (let i = 0; i < count; i += 1) {
        const dx = x[i] - px
        const dy = y[i] - py
        const d2 = dx * dx + dy * dy
        if (d2 >= R2) continue
        const d = Math.sqrt(d2) || 0.0001
        const fall = smoother(1 - d / R)
        const nx = dx / d
        const ny = dy / d
        const power = 255 * fall
        vx[i] += (-ny * 0.86 + nx * 0.22) * power
        vy[i] += (nx * 0.86 + ny * 0.22) * power
      }
      wake()
    }

    function step(dt) {
      if (!scene) return true
      const reduce = reduceQuery.matches
      const p = pointer

      const follow = 1 - Math.exp(-dt / 0.032)
      const oldX = p.x
      const oldY = p.y
      p.x += (p.tx - p.x) * follow
      p.y += (p.ty - p.y) * follow

      const rawVx = dt > 0 ? (p.x - oldX) / dt : 0
      const rawVy = dt > 0 ? (p.y - oldY) / dt : 0
      const vxTarget = clamp(rawVx, -1300, 1300)
      const vyTarget = clamp(rawVy, -1300, 1300)
      const velocityBlend = 1 - Math.exp(-dt / 0.09)
      p.vx += (vxTarget - p.vx) * velocityBlend
      p.vy += (vyTarget - p.vy) * velocityBlend

      const presenceTarget = p.inside || p.touchDown ? 1 : 0
      p.presence += (presenceTarget - p.presence) * (1 - Math.exp(-dt / 0.11))
      if (Math.abs(presenceTarget - p.presence) < 0.002) {
        p.presence = presenceTarget
      }

      const pointerSettled =
        Math.abs(p.tx - p.x) < 0.06 &&
        Math.abs(p.ty - p.y) < 0.06 &&
        Math.abs(p.vx) + Math.abs(p.vy) < 1.5
      const presenceSettled = p.presence === presenceTarget

      if (reduce) return pointerSettled && presenceSettled

      const { count, restX, restY, x, y, vx, vy } = scene
      const R = influenceRadius
      const R2 = R * R
      const activeField = p.presence > 0.002
      const push = 20
      const swirl = 26
      const drag = 0.02
      const stiffness = 135
      const damping = 10.5
      // Euler semi-implícito estable con dt <= 0.032 (omega * h < 0.4):
      // un solo paso por frame alcanza y cuesta la mitad.
      const substeps = 1
      const h = dt / substeps
      const maxOff = maxDisplacement

      for (let s = 0; s < substeps; s += 1) {
        if (activeField) {
          for (let i = 0; i < count; i += 1) {
            let targetX = restX[i]
            let targetY = restY[i]
            const dx = x[i] - p.x
            const dy = y[i] - p.y
            const d2 = dx * dx + dy * dy
            if (d2 < R2) {
              const d = Math.sqrt(d2) || 0.0001
              const fall = smoother(1 - d / R) * p.presence
              const nx = dx / d
              const ny = dy / d
              let offX = nx * push * fall - ny * swirl * fall + p.vx * drag * fall
              let offY = ny * push * fall + nx * swirl * fall + p.vy * drag * fall
              const offLen = Math.sqrt(offX * offX + offY * offY)
              if (offLen > maxOff) {
                const scale = maxOff / offLen
                offX *= scale
                offY *= scale
              }
              targetX += offX
              targetY += offY
            }
            const ax = (targetX - x[i]) * stiffness - vx[i] * damping
            const ay = (targetY - y[i]) * stiffness - vy[i] * damping
            vx[i] += ax * h
            vy[i] += ay * h
            x[i] += vx[i] * h
            y[i] += vy[i] * h
          }
        } else {
          for (let i = 0; i < count; i += 1) {
            const ax = (restX[i] - x[i]) * stiffness - vx[i] * damping
            const ay = (restY[i] - y[i]) * stiffness - vy[i] * damping
            vx[i] += ax * h
            vy[i] += ay * h
            x[i] += vx[i] * h
            y[i] += vy[i] * h
          }
        }
      }

      let maxSpeed = 0
      let maxOffset = 0
      for (let i = 0; i < count; i += 1) {
        const speed = Math.abs(vx[i]) + Math.abs(vy[i])
        if (speed > maxSpeed) maxSpeed = speed
        if (!activeField) {
          const offset =
            Math.abs(x[i] - restX[i]) + Math.abs(y[i] - restY[i])
          if (offset > maxOffset) maxOffset = offset
        }
      }

      if (maxSpeed < 0.24 && pointerSettled && presenceSettled) {
        if (activeField) return true
        if (maxOffset < 0.12) {
          for (let i = 0; i < count; i += 1) {
            x[i] = restX[i]
            y[i] = restY[i]
            vx[i] = 0
            vy[i] = 0
          }
          return true
        }
      }
      return false
    }

    function frame(now) {
      raf = 0
      if (destroyed || !visible) return
      const dt = lastTime
        ? Math.min(0.032, Math.max(0.001, (now - lastTime) / 1000))
        : 1 / 60
      lastTime = now
      const settled = step(dt)
      draw()
      if (!settled) {
        raf = requestAnimationFrame(frame)
      } else {
        lastTime = 0
      }
    }

    function wake() {
      if (raf || destroyed || !visible) return
      lastTime = 0
      raf = requestAnimationFrame(frame)
    }

    function readWrapRect() {
      if (!wrapRect) wrapRect = wrap.getBoundingClientRect()
      return wrapRect
    }

    function localFromClient(clientX, clientY) {
      const rect = readWrapRect()
      const scaleX = rect.width ? scene.W / rect.width : 1
      const scaleY = rect.height ? scene.H / rect.height : 1
      return {
        x: (clientX - rect.left) * scaleX,
        y: (clientY - rect.top) * scaleY,
        inside:
          clientX >= rect.left &&
          clientX <= rect.right &&
          clientY >= rect.top &&
          clientY <= rect.bottom,
      }
    }

    function activateAt(point) {
      pointer.tx = clamp(point.x, 0, scene.W)
      pointer.ty = clamp(point.y, 0, scene.H)
      if (!pointer.inside) {
        pointer.x = pointer.tx
        pointer.y = pointer.ty
        pointer.vx = 0
        pointer.vy = 0
        pointer.presence = 0
      }
      pointer.inside = true
    }

    function syncPointer(clientX, clientY, pointerType) {
      pointer.clientX = clientX
      pointer.clientY = clientY
      if (!scene) return
      if (pointerType === 'touch') {
        if (!pointer.touchDown) return
        const rect = readWrapRect()
        const scaleX = rect.width ? scene.W / rect.width : 1
        const scaleY = rect.height ? scene.H / rect.height : 1
        pointer.tx = clamp((clientX - rect.left) * scaleX, 0, scene.W)
        pointer.ty = clamp((clientY - rect.top) * scaleY, 0, scene.H)
        pointer.inside = true
        wake()
        return
      }
      if (pointer.touchDown) return
      const point = localFromClient(clientX, clientY)
      if (point.inside) {
        activateAt(point)
        wake()
      } else if (pointer.inside) {
        pointer.inside = false
        wake()
      }
    }

    function onPointerMove(event) {
      if (!visible || !scene) return
      syncPointer(event.clientX, event.clientY, event.pointerType)
    }

    function onPointerDown(event) {
      if (!scene) return
      if (event.pointerType === 'mouse' && event.button !== 0) return
      const point = localFromClient(event.clientX, event.clientY)
      if (!point.inside) return
      applyImpulse(point.x, point.y)
      if (event.pointerType === 'touch') {
        window.clearTimeout(touchReleaseTimer)
        pointer.touchDown = true
        pointer.touchId = event.pointerId
        activateAt(point)
        wake()
      } else {
        activateAt(point)
        wake()
      }
    }

    function onPointerEnd(event) {
      if (!pointer.touchDown) return
      if (pointer.touchId !== null && event.pointerId !== pointer.touchId) return
      pointer.touchDown = false
      pointer.touchId = null
      window.clearTimeout(touchReleaseTimer)
      touchReleaseTimer = window.setTimeout(() => {
        pointer.inside = false
        wake()
      }, 480)
    }

    function onScroll() {
      wrapRect = null
      if (!visible || !scene) return
      if (pointer.clientX === null || pointer.clientY === null) return
      if (pointer.touchDown) return
      syncPointer(pointer.clientX, pointer.clientY, 'mouse')
    }

    function onBlur() {
      pointer.inside = false
      pointer.touchDown = false
      pointer.touchId = null
      wake()
    }

    function onReduceChange() {
      if (!scene) return
      const { count, restX, restY, x, y, vx, vy } = scene
      if (reduceQuery.matches) {
        for (let i = 0; i < count; i += 1) {
          x[i] = restX[i]
          y[i] = restY[i]
          vx[i] = 0
          vy[i] = 0
        }
      }
      wake()
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerup', onPointerEnd, { passive: true })
    window.addEventListener('pointercancel', onPointerEnd, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('blur', onBlur)
    canvas.addEventListener('pointerdown', onPointerDown, { passive: true })
    reduceQuery.addEventListener?.('change', onReduceChange)

    const resizeObserver = new ResizeObserver(scheduleBuild)
    resizeObserver.observe(wrap)

    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
        wrapRect = null
        if (visible) wake()
      },
      { threshold: 0.01 },
    )
    visibilityObserver.observe(wrap)

    const onFontsDone = () => scheduleBuild()
    document.fonts?.addEventListener?.('loadingdone', onFontsDone)

    build()
    document.fonts?.ready?.then(() => {
      if (!destroyed) scheduleBuild()
    })

    return () => {
      destroyed = true
      cancelAnimationFrame(raf)
      cancelAnimationFrame(buildRaf)
      window.clearTimeout(touchReleaseTimer)
      resizeObserver.disconnect()
      visibilityObserver.disconnect()
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerup', onPointerEnd)
      window.removeEventListener('pointercancel', onPointerEnd)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('blur', onBlur)
      canvas.removeEventListener('pointerdown', onPointerDown)
      reduceQuery.removeEventListener?.('change', onReduceChange)
      document.fonts?.removeEventListener?.('loadingdone', onFontsDone)
    }
  }, [text, color, maxFontSize, uniform, align])

  return (
    <div
      ref={wrapRef}
      className={`dot-wordmark${className ? ` ${className}` : ''}`}
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="dot-wordmark__canvas" />
    </div>
  )
}

export default DotWordmark
