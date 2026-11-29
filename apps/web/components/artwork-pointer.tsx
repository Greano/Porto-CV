"use client"

import type { PointerEvent, ReactNode } from "react"

const finePointer = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"

function followPointer(event: PointerEvent<HTMLDivElement>) {
  if (event.pointerType !== "mouse" || !window.matchMedia(finePointer).matches) return

  const artwork = event.currentTarget
  const rect = artwork.getBoundingClientRect()
  const x = event.clientX - rect.left
  const y = event.clientY - rect.top

  artwork.style.setProperty("--pointer-x", `${x}px`)
  artwork.style.setProperty("--pointer-y", `${y}px`)
  artwork.style.setProperty("--artwork-x", `${(0.5 - x / rect.width) * 14}px`)
  artwork.style.setProperty("--artwork-y", `${(0.5 - y / rect.height) * 14}px`)
  artwork.dataset.pointer = "active"
}

function clearPointer(event: PointerEvent<HTMLDivElement>) {
  delete event.currentTarget.dataset.pointer
}

export function ArtworkPointer({ children }: { children: ReactNode }) {
  return (
    <div
      className="hero-image"
      onPointerMove={followPointer}
      onPointerLeave={clearPointer}
      onPointerCancel={clearPointer}
    >
      {children}
      <span className="artwork-cursor" aria-hidden="true" />
    </div>
  )
}
