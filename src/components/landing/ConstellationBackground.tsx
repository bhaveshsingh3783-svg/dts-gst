'use client'

import { useEffect, useRef } from 'react'

interface Node {
  x: number
  y: number
  vx: number
  vy: number
  baseX: number
  baseY: number
  radius: number
  label: string
  pulse: number
}

export default function ConstellationBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d', { alpha: false })
    if (!ctx) return

    let animationFrameId: number
    let width = 0
    let height = 0

    const mouse = {
      x: -1000,
      y: -1000,
      prevX: -1000,
      prevY: -1000,
      vx: 0,
      vy: 0,
      radius: 220,
    }

    let nodes: Node[] = []

    const handleResize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = document.documentElement.scrollHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      initNodes()
    }

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX
      mouse.y = e.clientY + window.scrollY
    }

    const handleMouseLeave = () => {
      mouse.x = -1000
      mouse.y = -1000
    }

    const handleScroll = () => {
      // Update mouse y with scroll position
      if (mouse.x > -500) {
        mouse.y = mouse.y
      }
    }

    const initNodes = () => {
      nodes = []
      const spacing = 55
      const cols = Math.ceil(width / spacing) + 1
      // Only render nodes for the viewport area for performance
      const viewportRows = Math.ceil(window.innerHeight / spacing) + 1

      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < viewportRows; j++) {
          const x = i * spacing
          const y = j * spacing
          nodes.push({
            x,
            y,
            vx: 0,
            vy: 0,
            baseX: x,
            baseY: y,
            radius: Math.random() * 1.2 + 1.2,
            label: `${(i * 7).toString(16).toUpperCase()}:${(j * 11).toString(16).toUpperCase()}`,
            pulse: Math.random() * Math.PI * 2,
          })
        }
      }
    }

    handleResize()
    window.addEventListener('resize', handleResize)
    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseleave', handleMouseLeave)
    window.addEventListener('scroll', handleScroll, { passive: true })

    let lastTime = performance.now()
    const SPRING_K = 18
    const DAMPING = 0.82
    const MAX_CONN_DIST = 75
    const MAX_CONN_DIST_SQ = MAX_CONN_DIST * MAX_CONN_DIST

    const render = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05)
      lastTime = now

      mouse.vx = (mouse.x - mouse.prevX) / (dt * 1000 || 1)
      mouse.vy = (mouse.y - mouse.prevY) / (dt * 1000 || 1)
      mouse.prevX = mouse.x
      mouse.prevY = mouse.y

      const speed = Math.sqrt(mouse.vx * mouse.vx + mouse.vy * mouse.vy)
      const scrollY = window.scrollY

      ctx.fillStyle = '#06070a'
      ctx.fillRect(0, 0, width, window.innerHeight)

      // Adjust mouse position for rendering in viewport space
      const mouseViewX = mouse.x
      const mouseViewY = mouse.y - scrollY

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i]
        n.pulse += dt * 3

        const dx = mouseViewX - n.x
        const dy = mouseViewY - n.y
        const dist = Math.sqrt(dx * dx + dy * dy)

        if (dist < mouse.radius && dist > 0) {
          const power = 1 - dist / mouse.radius
          const force = power * (1500 + speed * 150)
          const angle = Math.atan2(dy, dx)
          n.vx -= Math.cos(angle) * force * dt
          n.vy -= Math.sin(angle) * force * dt
        }

        const homeDx = n.baseX - n.x
        const homeDy = n.baseY - n.y
        n.vx += homeDx * SPRING_K * dt
        n.vy += homeDy * SPRING_K * dt
        n.vx *= DAMPING
        n.vy *= DAMPING
        n.x += n.vx * dt * 60
        n.y += n.vy * dt * 60
      }

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i]
        for (let j = i + 1; j < nodes.length; j++) {
          const n2 = nodes[j]
          const ndx = n.x - n2.x
          const ndy = n.y - n2.y
          const distSq = ndx * ndx + ndy * ndy

          if (distSq < MAX_CONN_DIST_SQ) {
            const nDist = Math.sqrt(distSq)
            const alpha = (1 - nDist / MAX_CONN_DIST) * 0.16
            ctx.strokeStyle = `rgba(255, 255, 255, ${alpha})`
            ctx.lineWidth = 0.7
            ctx.beginPath()
            ctx.moveTo(n.x, n.y)
            ctx.lineTo(n2.x, n2.y)
            ctx.stroke()
          }
        }
      }

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i]
        const dx = mouseViewX - n.x
        const dy = mouseViewY - n.y
        const dist = Math.sqrt(dx * dx + dy * dy)
        const isNear = dist < mouse.radius

        const baseAlpha = isNear ? 0.95 : 0.22 + Math.sin(n.pulse) * 0.08
        ctx.fillStyle = isNear
          ? `rgba(56, 189, 248, ${baseAlpha})`
          : `rgba(255, 255, 255, ${baseAlpha})`

        const currentRadius = isNear
          ? n.radius * 2.1
          : n.radius + Math.sin(n.pulse) * 0.3

        ctx.beginPath()
        ctx.arc(n.x, n.y, Math.max(0.5, currentRadius), 0, Math.PI * 2)
        ctx.fill()

        if (dist < 90) {
          const pulseRing = ((n.pulse * 20) % 30) + 4
          const ringAlpha = (1 - pulseRing / 34) * 0.45
          ctx.strokeStyle = `rgba(56, 189, 248, ${ringAlpha})`
          ctx.lineWidth = 1
          ctx.beginPath()
          ctx.arc(n.x, n.y, pulseRing, 0, Math.PI * 2)
          ctx.stroke()

          ctx.font = '8px ui-monospace, SFMono-Regular, Consolas, monospace'
          ctx.fillStyle = 'rgba(56, 189, 248, 0.85)'
          ctx.fillText(n.label, n.x + 10, n.y - 10)
        }
      }

      animationFrameId = requestAnimationFrame(render)
    }

    animationFrameId = requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(animationFrameId)
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseleave', handleMouseLeave)
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0"
      style={{ width: '100vw', height: '100vh' }}
    />
  )
}
