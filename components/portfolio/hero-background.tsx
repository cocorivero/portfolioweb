"use client"

import * as React from "react"

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
}

const BASE_PARTICLE_AREA = 36000
const MIN_PARTICLES = 18
const MAX_PARTICLES_DESKTOP = 100
const MAX_PARTICLES_MOBILE = 32
const LINE_DISTANCE_DESKTOP = 220
const LINE_DISTANCE_MOBILE = 150
const MAX_RADIUS = 3.4
const MIN_RADIUS = 1.4
const MAX_MOUSE_FORCE = 1.6
const MAX_CONNECTIONS_PER_PARTICLE = 5

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max)
}

function lerp(start: number, end: number, t: number) {
  return start + (end - start) * t
}

function resolveCssColor(color: string) {
  const value = color.trim()
  if (!value) {
    return "rgba(255,255,255,1)"
  }

  const element = document.createElement("span")
  element.style.color = value
  document.body.appendChild(element)
  const computed = getComputedStyle(element).color
  document.body.removeChild(element)

  return computed || value
}

function cssColorWithAlpha(cssColor: string, alpha: number) {
  const normalized = resolveCssColor(cssColor)
  const match = normalized.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/)

  if (!match) {
    return normalized
  }

  const [, r, g, b, existingAlpha] = match
  const baseAlpha = existingAlpha ? Number(existingAlpha) : 1
  return `rgba(${r}, ${g}, ${b}, ${clamp(baseAlpha * alpha, 0, 1)})`
}

function getCssVar(name: string, fallback: string) {
  const value = getComputedStyle(document.documentElement).getPropertyValue(name)
  return value ? value.trim() : fallback
}

function createGradient(ctx: CanvasRenderingContext2D, width: number, height: number, accentGlow: string, accent: string) {
  const gradient = ctx.createRadialGradient(
    width * 0.35,
    height * 0.2,
    0,
    width * 0.35,
    height * 0.2,
    Math.max(width, height) * 0.55,
  )
  gradient.addColorStop(0, accentGlow)
  gradient.addColorStop(0.4, accent)
  gradient.addColorStop(1, "transparent")
  return gradient
}

function createParticles(width: number, height: number, count: number): Particle[] {
  return Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.28,
    vy: (Math.random() - 0.5) * 0.28,
    radius: Math.random() * (MAX_RADIUS - MIN_RADIUS) + MIN_RADIUS,
  }))
}

interface CanvasState {
  width: number
  height: number
  dpr: number
  lineDistance: number
  lineDistanceSq: number
  particleCount: number
}

export function HeroBackground() {
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null)
  const animationFrame = React.useRef<number | null>(null)
  const canvasStateRef = React.useRef<CanvasState>({
    width: 0,
    height: 0,
    dpr: 1,
    lineDistance: LINE_DISTANCE_DESKTOP,
    lineDistanceSq: LINE_DISTANCE_DESKTOP * LINE_DISTANCE_DESKTOP,
    particleCount: MIN_PARTICLES,
  })
  const particlesRef = React.useRef<Particle[]>([])
  const gradientRef = React.useRef<CanvasGradient | null>(null)
  const reducedMotionRef = React.useRef(false)
  const mouseRef = React.useRef({
    x: null as number | null,
    y: null as number | null,
    tx: null as number | null,
    ty: null as number | null,
    radius: 180,
  })
  interface HeroBackgroundColors {
    accent: string
    accentGlow: string
    line: string
    dot: string
    surfaceGlow: string
  }
  const colorsRef = React.useRef<HeroBackgroundColors>({
    accent: "rgba(59,130,246,0.18)",
    accentGlow: "rgba(59,130,246,0.08)",
    line: "rgba(59,130,246,0.12)",
    dot: "rgba(59,130,246,0.9)",
    surfaceGlow: "rgba(15,23,42,0.04)",
  })
  const observerRef = React.useRef<ResizeObserver | null>(null)

  const updateColors = React.useCallback(() => {
    const accent = getCssVar("--color-primary-container", "#2563eb")
    const onSurface = getCssVar("--color-on-surface", "#0f172a")

    colorsRef.current = {
      accent: cssColorWithAlpha(accent, 0.18),
      accentGlow: cssColorWithAlpha(accent, 0.08),
      line: cssColorWithAlpha(accent, 0.16),
      dot: cssColorWithAlpha(accent, 0.88),
      surfaceGlow: cssColorWithAlpha(onSurface, 0.04),
    }

    const canvas = canvasRef.current
    const state = canvasStateRef.current
    if (canvas && state.width > 0 && state.height > 0) {
      const ctx = canvas.getContext("2d")
      if (ctx) {
        gradientRef.current = createGradient(ctx, state.width, state.height, colorsRef.current.accentGlow, colorsRef.current.accent)
      }
    }
  }, [])

  const resizeCanvas = React.useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const rect = canvas.getBoundingClientRect()
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const width = Math.max(1, Math.floor(rect.width * dpr))
    const height = Math.max(1, Math.floor(rect.height * dpr))
    canvas.width = width
    canvas.height = height

    const ctx = canvas.getContext("2d")
    if (!ctx) return
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

    const isMobile = rect.width <= 768
    const maxParticles = isMobile ? MAX_PARTICLES_MOBILE : MAX_PARTICLES_DESKTOP
    const targetParticles = clamp(Math.round((rect.width * rect.height) / BASE_PARTICLE_AREA), MIN_PARTICLES, maxParticles)
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const particleCount = reducedMotion ? clamp(Math.round(targetParticles / 1.8), 12, 24) : targetParticles
    const lineDistance = isMobile ? LINE_DISTANCE_MOBILE : LINE_DISTANCE_DESKTOP

    canvasStateRef.current = {
      width: rect.width,
      height: rect.height,
      dpr,
      lineDistance,
      lineDistanceSq: lineDistance * lineDistance,
      particleCount,
    }

    particlesRef.current = createParticles(rect.width, rect.height, particleCount)
    gradientRef.current = createGradient(ctx, rect.width, rect.height, colorsRef.current.accentGlow, colorsRef.current.accent)
    reducedMotionRef.current = reducedMotion
  }, [])

  React.useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    updateColors()
    resizeCanvas()

    const drawFrame = () => {
      const state = canvasStateRef.current
      const width = state.width
      const height = state.height
      const lineDistance = state.lineDistance
      const lineDistanceSq = state.lineDistanceSq
      const particles = particlesRef.current
      const mouse = mouseRef.current

      if (mouse.tx !== null && mouse.ty !== null) {
        mouse.x = mouse.x === null ? mouse.tx : lerp(mouse.x, mouse.tx, 0.3)
        mouse.y = mouse.y === null ? mouse.ty : lerp(mouse.y, mouse.ty, 0.3)
      } else if (mouse.x !== null && mouse.y !== null) {
        mouse.x = lerp(mouse.x, width / 2, 0.1)
        mouse.y = lerp(mouse.y, height / 2, 0.1)
        if (Math.hypot(mouse.x - width / 2, mouse.y - height / 2) < 10) {
          mouse.x = null
          mouse.y = null
        }
      }

      ctx.clearRect(0, 0, width, height)
      ctx.fillStyle = gradientRef.current ?? "transparent"
      ctx.fillRect(0, 0, width, height)

      const sortedParticles = particles.slice().sort((a, b) => a.x - b.x)
      for (let i = 0; i < sortedParticles.length; i += 1) {
        const particle = sortedParticles[i]
        let connectionCount = 0

        for (let j = i + 1; j < sortedParticles.length && connectionCount < MAX_CONNECTIONS_PER_PARTICLE; j += 1) {
          const other = sortedParticles[j]
          const dx = other.x - particle.x
          if (dx > lineDistance) break
          const dy = other.y - particle.y
          const distanceSq = dx * dx + dy * dy
          if (distanceSq > lineDistanceSq) continue

          const opacity = clamp(1 - distanceSq / lineDistanceSq, 0.25, 0.85)
          ctx.strokeStyle = cssColorWithAlpha(colorsRef.current.accent, opacity)
          ctx.lineWidth = 1.4
          ctx.beginPath()
          ctx.moveTo(particle.x, particle.y)
          ctx.lineTo(other.x, other.y)
          ctx.stroke()
          connectionCount += 1
        }
      }

      const isMouseActive = mouse.x !== null && mouse.y !== null
      const mouseX = mouse.x ?? 0
      const mouseY = mouse.y ?? 0
      const mouseRadius = mouse.radius
      const mouseRadiusSq = (mouseRadius + MAX_RADIUS) * (mouseRadius + MAX_RADIUS)

      particles.forEach((particle) => {
        if (particle.x <= 0 || particle.x >= width) {
          particle.vx *= -1
        }
        if (particle.y <= 0 || particle.y >= height) {
          particle.vy *= -1
        }

        if (isMouseActive) {
          const dx = particle.x - mouseX
          const dy = particle.y - mouseY
          const distSq = dx * dx + dy * dy

          if (distSq < mouseRadiusSq && distSq > 0) {
            const distance = Math.sqrt(distSq)
            const force = (1 - distance / mouseRadius) * 0.36
            particle.vx += (dx / distance) * force
            particle.vy += (dy / distance) * force
            particle.vx = clamp(particle.vx, -MAX_MOUSE_FORCE, MAX_MOUSE_FORCE)
            particle.vy = clamp(particle.vy, -MAX_MOUSE_FORCE, MAX_MOUSE_FORCE)
          }
        }

        particle.x += particle.vx
        particle.y += particle.vy

        ctx.beginPath()
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2)
        ctx.fillStyle = colorsRef.current.dot
        ctx.fill()
      })

      if (isMouseActive && !reducedMotionRef.current) {
        particles.forEach((particle) => {
          const dx = particle.x - mouseX
          const dy = particle.y - mouseY
          const distSq = dx * dx + dy * dy
          if (distSq < mouseRadiusSq) {
            const opacity = clamp(0.28 - distSq / (mouseRadiusSq * 1.5), 0.06, 0.32)
            ctx.strokeStyle = cssColorWithAlpha(colorsRef.current.accent, opacity)
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(particle.x, particle.y)
            ctx.lineTo(mouseX, mouseY)
            ctx.stroke()
          }
        })
      }

      animationFrame.current = window.requestAnimationFrame(drawFrame)
    }

    const handlePointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      mouseRef.current.tx = event.clientX - rect.left
      mouseRef.current.ty = event.clientY - rect.top
      if (mouseRef.current.x === null) {
        mouseRef.current.x = mouseRef.current.tx
        mouseRef.current.y = mouseRef.current.ty
      }
    }

    const handlePointerLeave = () => {
      mouseRef.current.tx = null
      mouseRef.current.ty = null
    }

    animationFrame.current = window.requestAnimationFrame(drawFrame)
    window.addEventListener("pointermove", handlePointerMove)
    window.addEventListener("pointerleave", handlePointerLeave)

    if (typeof ResizeObserver !== "undefined") {
      observerRef.current = new ResizeObserver(resizeCanvas)
      observerRef.current.observe(canvas)
    } else {
      window.addEventListener("resize", resizeCanvas)
    }

    const themeTarget = document.documentElement
    const mutationObserver = new MutationObserver((records) => {
      if (records.some((record) => record.attributeName === "class")) {
        updateColors()
      }
    })
    mutationObserver.observe(themeTarget, { attributes: true, attributeFilter: ["class"] })

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)")
    const handleSchemeChange = () => updateColors()
    mediaQuery.addEventListener?.("change", handleSchemeChange)

    return () => {
      if (animationFrame.current) {
        window.cancelAnimationFrame(animationFrame.current)
      }
      if (observerRef.current) {
        observerRef.current.disconnect()
      }
      window.removeEventListener("pointermove", handlePointerMove)
      window.removeEventListener("pointerleave", handlePointerLeave)
      window.removeEventListener("resize", resizeCanvas)
      mutationObserver.disconnect()
      mediaQuery.removeEventListener?.("change", handleSchemeChange)
    }
  }, [resizeCanvas, updateColors])

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  )
}
