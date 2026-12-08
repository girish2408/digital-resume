"use client"

import { useEffect, useRef } from "react"

/**
 * Full-screen canvas: a living network of "agents" (nodes) that pass
 * glowing messages (packets) to each other. Nodes lean towards the cursor.
 */
// Corporate blues and slate; one palette per theme.
const PALETTE = {
  dark: { nodes: ["#60a5fa", "#3b82f6", "#93c5fd", "#94a3b8", "#38bdf8"], packet: "#e0f2fe", linkAlpha: 0.32 },
  light: { nodes: ["#1d4ed8", "#2563eb", "#3b82f6", "#64748b", "#0369a1"], packet: "#1d4ed8", linkAlpha: 0.22 },
}
const isDark = () => document.documentElement.classList.contains("dark")

type Node = { x: number; y: number; vx: number; vy: number; r: number; ci: number }
type Packet = { a: number; b: number; t: number; speed: number }

export function AgentNetwork() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current!
    const ctx = canvas.getContext("2d")!
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let w = 0, h = 0, dpr = 1, raf = 0
    let nodes: Node[] = []
    const packets: Packet[] = []
    const mouse = { x: -9999, y: -9999 }
    const LINK = () => (w < 640 ? 120 : 165)

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.round(Math.min(70, Math.max(26, (w * h) / 22000)))
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        r: Math.random() * 1.6 + 1.2,
        ci: Math.floor(Math.random() * 5),
      }))
    }

    const spawnPacket = () => {
      const a = Math.floor(Math.random() * nodes.length)
      let best = -1, bestD = Infinity
      for (let i = 0; i < nodes.length; i++) {
        if (i === a) continue
        const d = Math.hypot(nodes[i].x - nodes[a].x, nodes[i].y - nodes[a].y)
        if (d < LINK() && d < bestD && Math.random() > 0.3) { best = i; bestD = d }
      }
      if (best >= 0) packets.push({ a, b: best, t: 0, speed: 0.008 + Math.random() * 0.01 })
    }

    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      const L = LINK()
      const pal = isDark() ? PALETTE.dark : PALETTE.light
      const col = (n: Node) => pal.nodes[n.ci]

      for (const n of nodes) {
        if (!reduce) {
          const dx = mouse.x - n.x, dy = mouse.y - n.y, d = Math.hypot(dx, dy)
          if (d < 180 && d > 1) { n.vx += (dx / d) * 0.012; n.vy += (dy / d) * 0.012 }
          n.vx *= 0.99; n.vy *= 0.99
          const sp = Math.hypot(n.vx, n.vy)
          if (sp < 0.08) { n.vx += (Math.random() - 0.5) * 0.04; n.vy += (Math.random() - 0.5) * 0.04 }
          n.x += n.vx; n.y += n.vy
          if (n.x < -20) n.x = w + 20; if (n.x > w + 20) n.x = -20
          if (n.y < -20) n.y = h + 20; if (n.y > h + 20) n.y = -20
        }
      }

      // links
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i], b = nodes[j]
          const d = Math.hypot(a.x - b.x, a.y - b.y)
          if (d < L) {
            const g = ctx.createLinearGradient(a.x, a.y, b.x, b.y)
            const alpha = (1 - d / L) * pal.linkAlpha
            g.addColorStop(0, col(a) + Math.round(alpha * 255).toString(16).padStart(2, "0"))
            g.addColorStop(1, col(b) + Math.round(alpha * 255).toString(16).padStart(2, "0"))
            ctx.strokeStyle = g
            ctx.lineWidth = 0.7
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke()
          }
        }
      }

      // nodes
      for (const n of nodes) {
        const near = Math.hypot(mouse.x - n.x, mouse.y - n.y) < 140
        ctx.shadowBlur = near ? 14 : 6
        ctx.shadowColor = col(n)
        ctx.fillStyle = col(n)
        ctx.beginPath(); ctx.arc(n.x, n.y, near ? n.r * 1.8 : n.r, 0, Math.PI * 2); ctx.fill()
      }

      // packets
      if (!reduce && Math.random() < 0.08 && packets.length < 18) spawnPacket()
      for (let k = packets.length - 1; k >= 0; k--) {
        const p = packets[k]
        p.t += p.speed
        const a = nodes[p.a], b = nodes[p.b]
        if (p.t >= 1 || !a || !b) { packets.splice(k, 1); continue }
        const x = a.x + (b.x - a.x) * p.t, y = a.y + (b.y - a.y) * p.t
        ctx.shadowBlur = 12; ctx.shadowColor = pal.packet; ctx.fillStyle = pal.packet
        ctx.beginPath(); ctx.arc(x, y, 1.8, 0, Math.PI * 2); ctx.fill()
      }
      ctx.shadowBlur = 0

      if (!reduce) raf = requestAnimationFrame(draw)
    }

    const onMove = (e: PointerEvent) => { mouse.x = e.clientX; mouse.y = e.clientY }
    const onLeave = () => { mouse.x = -9999; mouse.y = -9999 }
    const onVis = () => { cancelAnimationFrame(raf); if (!document.hidden && !reduce) raf = requestAnimationFrame(draw) }

    resize(); draw()
    window.addEventListener("resize", resize)
    window.addEventListener("pointermove", onMove)
    window.addEventListener("pointerleave", onLeave)
    document.addEventListener("visibilitychange", onVis)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("resize", resize)
      window.removeEventListener("pointermove", onMove)
      window.removeEventListener("pointerleave", onLeave)
      document.removeEventListener("visibilitychange", onVis)
    }
  }, [])

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-0 opacity-45 sm:opacity-60 dark:opacity-60 dark:sm:opacity-80" />
}
