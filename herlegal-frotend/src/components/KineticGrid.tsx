import { useEffect, useRef } from 'react'

interface Point {
  ox: number; oy: number;
  x: number; y: number;
}

export function KineticGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const mouseRef = useRef({ x: -9999, y: -9999 })
  const timeRef = useRef(0)
  const frameRef = useRef(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resize = () => {
      const dpr = window.devicePixelRatio || 1
      canvas!.width = window.innerWidth * dpr
      canvas!.height = window.innerHeight * dpr
      ctx!.scale(dpr, dpr)
    }
    resize()
    window.addEventListener('resize', resize)

    const onMouse = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY }
    }
    const onLeave = () => {
      mouseRef.current = { x: -9999, y: -9999 }
    }
    window.addEventListener('mousemove', onMouse)
    window.addEventListener('mouseleave', onLeave)

    const GRID_SIZE = 48
    let points: Point[][] = []

    const rebuild = () => {
      const w = canvas!.width / (window.devicePixelRatio || 1)
      const h = canvas!.height / (window.devicePixelRatio || 1)
      points = []
      for (let row = -1; row <= Math.ceil(h / GRID_SIZE); row++) {
        const p: Point[] = []
        for (let col = -1; col <= Math.ceil(w / GRID_SIZE); col++) {
          const ox = col * GRID_SIZE
          const oy = row * GRID_SIZE
          p.push({ ox, oy, x: ox, y: oy })
        }
        points.push(p)
      }
    }
    rebuild()
    window.addEventListener('resize', rebuild)

    const animate = () => {
      timeRef.current += 0.008
      const mx = mouseRef.current.x
      const my = mouseRef.current.y
      const w = canvas!.width / (window.devicePixelRatio || 1)
      const h = canvas!.height / (window.devicePixelRatio || 1)

      ctx!.clearRect(0, 0, w, h)

      for (let row = 0; row < points.length; row++) {
        for (let col = 0; col < points[row].length; col++) {
          const p = points[row][col]
          const wave = Math.sin(p.ox * 0.02 + timeRef.current) * 4
            + Math.sin(p.oy * 0.015 + timeRef.current * 0.7) * 3

          let dx = 0
          let dy = 0
          if (mx > -1000) {
            const dist = Math.hypot(p.ox - mx, p.oy - my)
            const strength = Math.max(0, 1 - dist / 280)
            const angle = Math.atan2(p.oy - my, p.ox - mx)
            const force = strength * strength * 40
            dx += Math.cos(angle) * force
            dy += Math.sin(angle) * force
          }

          p.x = p.ox + dx + wave
          p.y = p.oy + dy + Math.cos(p.ox * 0.025 + timeRef.current * 0.5) * 2
        }
      }

      ctx!.strokeStyle = 'rgba(200,16,46,0.06)'
      ctx!.lineWidth = 0.8

      for (let row = 0; row < points.length; row++) {
        ctx!.beginPath()
        for (let col = 0; col < points[row].length; col++) {
          const p = points[row][col]
          col === 0 ? ctx!.moveTo(p.x, p.y) : ctx!.lineTo(p.x, p.y)
        }
        ctx!.stroke()
      }

      for (let col = 0; col < (points[0]?.length || 0); col++) {
        ctx!.beginPath()
        for (let row = 0; row < points.length; row++) {
          const p = points[row]?.[col]
          if (!p) continue
          row === 0 ? ctx!.moveTo(p.x, p.y) : ctx!.lineTo(p.x, p.y)
        }
        ctx!.stroke()
      }

      for (let row = 0; row < points.length; row++) {
        for (let col = 0; col < points[row].length; col++) {
          const p = points[row][col]
          const isNear = mx > -1000 && Math.hypot(p.x - mx, p.y - my) < 60
          if (isNear) {
            ctx!.beginPath()
            ctx!.arc(p.x, p.y, 2.5, 0, Math.PI * 2)
            ctx!.fillStyle = 'rgba(200,16,46,0.25)'
            ctx!.fill()
          }
        }
      }

      frameRef.current = requestAnimationFrame(animate)
    }
    frameRef.current = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(frameRef.current)
      window.removeEventListener('resize', resize)
      window.removeEventListener('resize', rebuild)
      window.removeEventListener('mousemove', onMouse)
      window.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none"
      style={{ zIndex: 0 }}
    />
  )
}
