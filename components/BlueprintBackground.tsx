"use client"

import { useEffect, useRef } from "react"

/**
 * Full-screen canvas drawn like a living system blueprint.
 * Right-angled traces snap to the page grid and always climb up and to the
 * right (each one is a staircase: the "next step"). A service box sits at the
 * start of each trace, a deploy point at the end, and a pulse of data travels
 * along it. Traces near the cursor light up.
 */
const GRID = 56
const LABELS = ["spec", "api", "ui", "db", "queue", "auth", "test", "ci", "rag", "agent", "infra", "review"]

const PALETTE = {
  dark: { line: "96,165,250", node: "147,197,253", pulse: "224,242,254", text: "148,163,184", base: 0.2 },
  light: { line: "29,78,216", node: "29,78,216", pulse: "29,78,216", text: "71,85,105", base: 0.14 },
}
const isDark = () => document.documentElement.classList.contains("dark")

type Pt = { x: number; y: number }
type Route = { pts: Pt[]; len: number; born: number; life: number; pulse: number; speed: number; label: string }

export function BlueprintBackground() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current!
    const ctx = canvas.getContext("2d")!
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let w = 0, h = 0, raf = 0
    let routes: Route[] = []
    const mouse = { x: -9999, y: -9999 }

    const makeRoute = (now: number, instant = false): Route => {
      const cols = Math.ceil(w / GRID), rows = Math.ceil(h / GRID)
      let x = (Math.floor(Math.random() * (cols + 2)) - 2) * GRID
      let y = (Math.floor(Math.random() * rows) + 2) * GRID
      const pts: Pt[] = [{ x, y }]
      const steps = 3 + Math.floor(Math.random() * 4)
      let horizontal = Math.random() > 0.4
      let len = 0
      for (let i = 0; i < steps; i++) {
        const d = (1 + Math.floor(Math.random() * (horizontal ? 4 : 2))) * GRID
        if (horizontal) x += d
        else y -= d // always upward: every trace is a staircase
        len += d
        pts.push({ x, y })
        horizontal = !horizontal
      }
      return {
        pts, len,
        born: instant ? now - 2000 - Math.random() * 8000 : now,
        life: 14000 + Math.random() * 14000,
        pulse: Math.random(),
        speed: (50 + Math.random() * 50) / len, // px per second, as a share of the route
        label: LABELS[Math.floor(Math.random() * LABELS.length)],
      }
    }

    const pointAt = (r: Route, dist: number): Pt => {
      let left = Math.max(0, Math.min(r.len, dist))
      for (let i = 1; i < r.pts.length; i++) {
        const a = r.pts[i - 1], b = r.pts[i]
        const seg = Math.abs(b.x - a.x) + Math.abs(b.y - a.y)
        if (left <= seg) {
          const t = seg ? left / seg : 0
          return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t }
        }
        left -= seg
      }
      return r.pts[r.pts.length - 1]
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.round(Math.min(22, Math.max(7, (w * h) / 55000)))
      const now = performance.now()
      routes = Array.from({ length: count }, () => makeRoute(now, true))
    }

    let last = performance.now()
    const draw = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      ctx.clearRect(0, 0, w, h)
      const pal = isDark() ? PALETTE.dark : PALETTE.light
      const wide = w >= 900

      routes.forEach((r, idx) => {
        const age = now - r.born
        if (age > r.life && !reduce) { routes[idx] = makeRoute(now); return }
        const fade = reduce ? 1 : Math.min(1, age / 1200, (r.life - age) / 1500)
        const start = r.pts[0], end = r.pts[r.pts.length - 1]
        const mid = pointAt(r, r.len / 2)
        const near = Math.hypot(mouse.x - mid.x, mouse.y - mid.y) < 190
        const alpha = fade * (near ? pal.base * 2.6 : pal.base)

        // the trace
        ctx.strokeStyle = `rgba(${pal.line},${alpha})`
        ctx.lineWidth = near ? 1.4 : 1
        ctx.beginPath()
        ctx.moveTo(start.x, start.y)
        for (let i = 1; i < r.pts.length; i++) ctx.lineTo(r.pts[i].x, r.pts[i].y)
        ctx.stroke()

        // corner joints
        ctx.fillStyle = `rgba(${pal.node},${alpha * 1.4})`
        for (let i = 1; i < r.pts.length - 1; i++) ctx.fillRect(r.pts[i].x - 1.5, r.pts[i].y - 1.5, 3, 3)

        // service box at the start
        ctx.strokeStyle = `rgba(${pal.node},${alpha * 2})`
        ctx.lineWidth = 1
        ctx.strokeRect(start.x - 5, start.y - 5, 10, 10)
        ctx.fillRect(start.x - 1.5, start.y - 1.5, 3, 3)
        if (wide) {
          ctx.font = "10px 'JetBrains Mono Variable', ui-monospace, monospace"
          ctx.fillStyle = `rgba(${pal.text},${Math.min(0.75, alpha * 2.4)})`
          ctx.fillText(r.label, start.x + 10, start.y + 16)
        }

        // deploy point at the end
        ctx.beginPath(); ctx.arc(end.x, end.y, 3, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${pal.node},${alpha * 2.2})`; ctx.fill()
        ctx.beginPath(); ctx.arc(end.x, end.y, 7, 0, Math.PI * 2)
        ctx.strokeStyle = `rgba(${pal.node},${alpha * 0.9})`; ctx.stroke()

        // travelling pulse with a short tail
        if (!reduce) {
          r.pulse += r.speed * dt
          if (r.pulse > 1.15) r.pulse = -0.1
          const head = r.pulse * r.len
          for (let k = 0; k < 10; k++) {
            const d = head - k * 6
            if (d < 0 || d > r.len) continue
            const p = pointAt(r, d)
            ctx.beginPath(); ctx.arc(p.x, p.y, k === 0 ? 2.2 : 1.4, 0, Math.PI * 2)
            ctx.fillStyle = `rgba(${pal.pulse},${fade * (1 - k / 10) * (isDark() ? 0.9 : 0.6)})`
            ctx.fill()
          }
        }
      })

      if (!reduce) raf = requestAnimationFrame(draw)
    }

    const onMove = (e: PointerEvent) => { mouse.x = e.clientX; mouse.y = e.clientY }
    const onLeave = () => { mouse.x = -9999; mouse.y = -9999 }
    const onVis = () => {
      cancelAnimationFrame(raf)
      if (!document.hidden && !reduce) { last = performance.now(); raf = requestAnimationFrame(draw) }
    }
    // redraw once when the theme flips, for visitors with reduced motion
    const themeWatch = new MutationObserver(() => { if (reduce) draw(performance.now()) })
    themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })

    resize(); draw(performance.now())
    const onResize = () => { resize(); if (reduce) draw(performance.now()) }
    window.addEventListener("resize", onResize)
    window.addEventListener("pointermove", onMove)
    window.addEventListener("pointerleave", onLeave)
    document.addEventListener("visibilitychange", onVis)
    return () => {
      cancelAnimationFrame(raf)
      themeWatch.disconnect()
      window.removeEventListener("resize", onResize)
      window.removeEventListener("pointermove", onMove)
      window.removeEventListener("pointerleave", onLeave)
      document.removeEventListener("visibilitychange", onVis)
    }
  }, [])

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-0" />
}
