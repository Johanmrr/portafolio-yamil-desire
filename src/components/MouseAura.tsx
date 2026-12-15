import { useEffect, useRef } from 'react'

interface Sparkle {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  rotation: number
  vRot: number
  life: number
  decay: number
  color: string
  kind: 'star' | 'dot'
}

const CORAL_PALETTE = ['#FF5C5C', '#FF7E7E', '#FF9F9F', '#FFC2B8', '#FFE0D9']
const WHITE_PALETTE = ['#FFFFFF', '#FFF5F5', '#FFE3E3', '#FFF0D4']

function drawFourPointStar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  rotation: number,
  color: string,
  alpha: number
) {
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(rotation)
  ctx.globalAlpha = alpha
  ctx.fillStyle = color
  ctx.shadowColor = color
  ctx.shadowBlur = radius * 1.8

  const inner = radius * 0.24
  ctx.beginPath()
  for (let i = 0; i < 8; i++) {
    const r = i % 2 === 0 ? radius : inner
    const angle = (i * Math.PI) / 4
    const px = Math.cos(angle) * r
    const py = Math.sin(angle) * r
    if (i === 0) ctx.moveTo(px, py)
    else ctx.lineTo(px, py)
  }
  ctx.closePath()
  ctx.fill()
  ctx.restore()
}

export function MouseAura() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!canHover || reducedMotion) return

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let dpr = Math.min(window.devicePixelRatio || 1, 2)
    let width = window.innerWidth
    let height = window.innerHeight

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()

    const sparkles: Sparkle[] = []
    let lastSpawnX = -100
    let lastSpawnY = -100
    let pointerX = -200
    let pointerY = -200
    let glowX = -200
    let glowY = -200
    let glowAlpha = 0
    let pointerActive = false
    let overCoral = false
    let frameId = 0

    const spawnSparkle = (x: number, y: number, burst = false) => {
      const palette = overCoral ? WHITE_PALETTE : CORAL_PALETTE
      const color = palette[Math.floor(Math.random() * palette.length)] ?? '#FF5C5C'
      const angle = Math.random() * Math.PI * 2
      const speed = burst ? 0.6 + Math.random() * 1.4 : 0.15 + Math.random() * 0.45
      const isStar = Math.random() > 0.35

      sparkles.push({
        x: x + (Math.random() - 0.5) * (burst ? 6 : 12),
        y: y + (Math.random() - 0.5) * (burst ? 6 : 12),
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed + 0.18,
        size: isStar ? 4.2 + Math.random() * 5.2 : 1.6 + Math.random() * 2.2,
        rotation: Math.random() * Math.PI,
        vRot: (Math.random() - 0.5) * 0.08,
        life: 1,
        decay: burst ? 0.022 + Math.random() * 0.015 : 0.018 + Math.random() * 0.014,
        color,
        kind: isStar ? 'star' : 'dot',
      })

      if (sparkles.length > 55) {
        sparkles.shift()
      }
    }

    const onPointerMove = (event: PointerEvent) => {
      const x = event.clientX
      const y = event.clientY
      pointerX = x
      pointerY = y

      if (!pointerActive) {
        glowX = x
        glowY = y
        pointerActive = true
      }

      const target = event.target as HTMLElement | null
      overCoral = Boolean(target?.closest('.bg-coral-panel'))

      const dx = x - lastSpawnX
      const dy = y - lastSpawnY
      const dist = Math.hypot(dx, dy)

      if (dist >= 16) {
        spawnSparkle(x, y, false)
        if (dist >= 42) {
          spawnSparkle(x - dx * 0.45, y - dy * 0.45, false)
        }
        lastSpawnX = x
        lastSpawnY = y
      }
    }

    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null
      overCoral = Boolean(target?.closest('.bg-coral-panel'))
      for (let i = 0; i < 6; i++) {
        spawnSparkle(event.clientX, event.clientY, true)
      }
    }

    const onPointerLeave = () => {
      pointerActive = false
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height)

      glowX += (pointerX - glowX) * 0.14
      glowY += (pointerY - glowY) * 0.14
      glowAlpha += ((pointerActive ? 1 : 0) - glowAlpha) * 0.1

      if (glowAlpha > 0.01) {
        const gradient = ctx.createRadialGradient(glowX, glowY, 0, glowX, glowY, 95)
        if (overCoral) {
          gradient.addColorStop(0, `rgba(255, 255, 255, ${0.22 * glowAlpha})`)
          gradient.addColorStop(0.5, `rgba(255, 240, 240, ${0.08 * glowAlpha})`)
          gradient.addColorStop(1, 'rgba(255, 255, 255, 0)')
        } else {
          gradient.addColorStop(0, `rgba(255, 92, 92, ${0.14 * glowAlpha})`)
          gradient.addColorStop(0.5, `rgba(255, 140, 140, ${0.05 * glowAlpha})`)
          gradient.addColorStop(1, 'rgba(255, 92, 92, 0)')
        }
        ctx.fillStyle = gradient
        ctx.beginPath()
        ctx.arc(glowX, glowY, 95, 0, Math.PI * 2)
        ctx.fill()
      }

      for (let i = sparkles.length - 1; i >= 0; i--) {
        const p = sparkles[i]
        p.x += p.vx
        p.y += p.vy
        p.rotation += p.vRot
        p.life -= p.decay

        if (p.life <= 0) {
          sparkles.splice(i, 1)
          continue
        }

        const eased = p.life * p.life
        const currentSize = p.size * (0.45 + eased * 0.65)

        if (p.kind === 'star') {
          drawFourPointStar(ctx, p.x, p.y, currentSize, p.rotation, p.color, eased * 0.92)
        } else {
          ctx.save()
          ctx.globalAlpha = eased * 0.85
          ctx.fillStyle = p.color
          ctx.shadowColor = p.color
          ctx.shadowBlur = currentSize * 3
          ctx.beginPath()
          ctx.arc(p.x, p.y, currentSize, 0, Math.PI * 2)
          ctx.fill()
          ctx.restore()
        }
      }

      frameId = window.requestAnimationFrame(render)
    }

    window.addEventListener('resize', resize, { passive: true })
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerdown', onPointerDown, { passive: true })
    document.addEventListener('pointerleave', onPointerLeave)
    frameId = window.requestAnimationFrame(render)

    return () => {
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('pointerleave', onPointerLeave)
      window.cancelAnimationFrame(frameId)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 hidden lg:block h-full w-full"
    />
  )
}
