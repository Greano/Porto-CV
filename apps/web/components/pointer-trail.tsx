"use client"

import { useEffect, useRef } from "react"

export const animatedPointer = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"

type Point = { x: number; y: number; time: number }

const lifetime = 300
const maxPoints = 28

export function PointerTrail() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const cursorRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const cursor = cursorRef.current
    const context = canvas?.getContext("2d")
    if (!canvas || !cursor || !context) return

    const pointer = window.matchMedia(animatedPointer)
    const root = document.documentElement
    let points: Point[] = []
    let frame = 0
    let width = 0
    let height = 0

    function clear() {
      delete root.dataset.customCursor
      window.cancelAnimationFrame(frame)
      frame = 0
      points = []
      context!.clearRect(0, 0, width, height)
    }

    function resize() {
      clear()
      if (!pointer.matches) return

      width = window.innerWidth
      height = window.innerHeight
      const scale = Math.min(window.devicePixelRatio || 1, 2)
      canvas!.width = Math.round(width * scale)
      canvas!.height = Math.round(height * scale)
      context!.setTransform(scale, 0, 0, scale, 0, 0)
      context!.lineCap = "round"
    }

    function draw(now: number) {
      frame = 0
      points = points.filter(({ time }) => now - time < lifetime)
      context!.clearRect(0, 0, width, height)

      for (let i = 1; i < points.length; i++) {
        const from = points[i - 1]!
        const to = points[i]!
        const strength = Math.max(0, 1 - (now - from.time) / lifetime)
        context!.strokeStyle = `rgba(155, 183, 222, ${strength * 0.32})`
        context!.lineWidth = 0.6 + strength * 1.65
        context!.beginPath()
        context!.moveTo(from.x, from.y)
        context!.lineTo(to.x, to.y)
        context!.stroke()
      }

      if (points.length > 0) frame = window.requestAnimationFrame(draw)
    }

    function track(event: PointerEvent) {
      const target = event.target
      if (!pointer.matches || event.pointerType !== "mouse" || !(target instanceof Element)
        || target.closest("input, textarea, select, audio, video, [contenteditable]")) {
        if (root.dataset.customCursor) clear()
        return
      }

      const point = { x: event.clientX, y: event.clientY, time: performance.now() }
      cursor!.style.transform = `translate3d(${point.x}px, ${point.y}px, 0)`
      root.dataset.customCursor = target.closest(".hero-image") ? "artwork"
        : target.closest("a[href], button:not(:disabled), summary") ? "action" : "default"

      const previous = points.at(-1)
      if (previous && Math.hypot(point.x - previous.x, point.y - previous.y) < 3) return

      points.push(point)
      if (points.length > maxPoints) points.shift()
      if (!frame) frame = window.requestAnimationFrame(draw)
    }

    resize()
    pointer.addEventListener("change", resize)
    window.addEventListener("pointermove", track, { passive: true })
    window.addEventListener("resize", resize)
    window.addEventListener("blur", clear)
    root.addEventListener("pointerleave", clear)
    window.addEventListener("pointercancel", clear)

    return () => {
      clear()
      pointer.removeEventListener("change", resize)
      window.removeEventListener("pointermove", track)
      window.removeEventListener("resize", resize)
      window.removeEventListener("blur", clear)
      root.removeEventListener("pointerleave", clear)
      window.removeEventListener("pointercancel", clear)
    }
  }, [])

  return (
    <>
      <canvas className="pointer-trail" ref={canvasRef} aria-hidden="true" />
      <span className="portfolio-cursor" ref={cursorRef} aria-hidden="true" />
    </>
  )
}
