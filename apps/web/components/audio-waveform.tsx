"use client"

import { AudioLines } from "lucide-react"

export function AudioWaveform({ waveform, progress = 0 }: { waveform?: number[]; progress?: number }) {
  return (
    <div className="audio-waveform" aria-hidden="true">
      {waveform?.length ? waveform.map((level, index) => (
        <span key={index} style={{ height: `${level}%` }} data-played={index < progress * waveform.length} />
      )) : <AudioLines />}
    </div>
  )
}
