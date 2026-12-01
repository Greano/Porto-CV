"use client"

import { AudioLines } from "lucide-react"
import type { PointerEvent } from "react"

type WaveformSeek = {
  duration: number
  time: number
  label: string
  valueText: string
  onSeek: (time: number) => void
}

export function AudioWaveform({ waveform, progress = 0, seek }: {
  waveform?: number[]
  progress?: number
  seek?: WaveformSeek
}) {
  function seekFromPointer(event: PointerEvent<HTMLInputElement>) {
    if (!seek || !seek.duration) return
    const { left, width } = event.currentTarget.getBoundingClientRect()
    const fraction = Math.min(1, Math.max(0, (event.clientX - left) / width))
    seek.onSeek(fraction * seek.duration)
  }

  return (
    <div className="audio-waveform" aria-hidden={seek ? undefined : true}>
      {waveform?.length ? waveform.map((level, index) => (
        <span key={index} aria-hidden="true" style={{ height: `${level}%` }} data-played={index < progress * waveform.length} />
      )) : <AudioLines aria-hidden="true" />}
      {seek && (
        <>
          {seek.duration > 0 && <div className="audio-playhead" aria-hidden="true" style={{ left: `${Math.min(progress, 1) * 100}%` }} />}
          <input
            className="audio-waveform-seek"
            type="range"
            min={0}
            max={seek.duration || 1}
            step="any"
            value={Math.min(seek.time, seek.duration)}
            disabled={!seek.duration}
            aria-label={seek.label}
            aria-valuetext={seek.valueText}
            onChange={({ currentTarget }) => seek.onSeek(currentTarget.valueAsNumber)}
            onPointerDown={(event) => {
              if (!event.isPrimary || event.button !== 0) return
              event.preventDefault()
              event.currentTarget.focus({ preventScroll: true })
              event.currentTarget.setPointerCapture(event.pointerId)
              seekFromPointer(event)
            }}
            onPointerMove={(event) => {
              if (event.currentTarget.hasPointerCapture(event.pointerId)) seekFromPointer(event)
            }}
          />
        </>
      )}
    </div>
  )
}
