"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react"
import { Button } from "@workspace/ui/components/button"

import { assetPath, type GalleryImage } from "@/lib/portfolio"

type GalleryProps = {
  images: GalleryImage[]
  title: string
  autoplay?: boolean
  layout?: "landscape" | "poster"
  overlayControls?: boolean
}

export function Gallery({ images, title, autoplay = false, layout = "landscape", overlayControls = false }: GalleryProps) {
  const host = useRef<HTMLDivElement>(null)
  const swipe = useRef<{ x: number; y: number } | null>(null)
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [automatic, setAutomatic] = useState(false)
  const multiple = images.length > 1
  const current = images[index]!
  const src = assetPath(current.src)
  const image = (
    <Image
      key={src}
      src={src}
      alt={current.alt ?? ""}
      fill
      draggable={false}
      sizes={layout === "poster" ? "(max-width: 520px) 90vw, 432px" : "(max-width: 850px) 100vw, 54vw"}
    />
  )

  function move(step: number) {
    setAutomatic(false)
    setIndex((value) => (value + step + images.length) % images.length)
  }

  useEffect(() => {
    const element = host.current
    if (!autoplay || !multiple || paused || !element) return

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")
    let visible = false
    const observer = new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting && entry.intersectionRatio >= 0.5)
    }, { threshold: 0.5 })
    observer.observe(element)

    const timer = window.setInterval(() => {
      if (!visible || document.hidden || reducedMotion.matches || element.matches(":hover, :focus-within")) return
      setAutomatic(true)
      setIndex((value) => (value + 1) % images.length)
    }, 5000)

    return () => {
      observer.disconnect()
      window.clearInterval(timer)
    }
  }, [autoplay, images.length, multiple, paused])

  const toolbar = multiple && (
    <div className="gallery-toolbar">
      <span aria-live={automatic ? "off" : "polite"} aria-atomic="true">Image {index + 1} / {images.length}</span>
      <div className="gallery-actions">
        {autoplay && (
          <Button className="gallery-control autoplay-control" type="button" variant="outline" size="icon" aria-label={paused ? "Play slideshow" : "Pause slideshow"} onClick={() => setPaused(!paused)}>
            {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
          </Button>
        )}
        <Button className="gallery-control" type="button" variant="outline" size="icon" aria-label="Previous image" onClick={() => move(-1)}>
          <ChevronLeft aria-hidden="true" />
        </Button>
        <Button className="gallery-control" type="button" variant="outline" size="icon" aria-label="Next image" onClick={() => move(1)}>
          <ChevronRight aria-hidden="true" />
        </Button>
      </div>
    </div>
  )

  return (
    <div
      className="gallery"
      data-layout={layout}
      ref={host}
      role="group"
      aria-roledescription={multiple ? "carousel" : undefined}
      aria-label={`${title} images`}
      aria-keyshortcuts={multiple ? "ArrowLeft ArrowRight" : undefined}
      tabIndex={multiple ? 0 : undefined}
      onKeyDown={(event) => {
        if (!multiple || (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) return
        event.preventDefault()
        move(event.key === "ArrowLeft" ? -1 : 1)
      }}
    >
      <figure>
        <div
          className="gallery-view"
          onPointerDown={(event) => {
            if (multiple && event.pointerType === "touch" && event.isPrimary) {
              swipe.current = { x: event.clientX, y: event.clientY }
            }
          }}
          onPointerCancel={() => { swipe.current = null }}
          onPointerUp={(event) => {
            const start = swipe.current
            swipe.current = null
            if (!start || !event.isPrimary) return
            const x = event.clientX - start.x
            const y = event.clientY - start.y
            if (Math.abs(x) > 40 && Math.abs(x) > Math.abs(y)) move(x < 0 ? 1 : -1)
          }}
        >
          {image}
          {overlayControls && toolbar}
        </div>
        {current.caption && <figcaption><span className="gallery-caption">{current.caption}</span></figcaption>}
      </figure>
      {!overlayControls && toolbar}
    </div>
  )
}
