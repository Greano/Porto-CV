"use client"

import { useEffect, useRef, useState } from "react"
import { Pause, Play, Volume2, VolumeX } from "lucide-react"

import { AudioWaveform } from "@/components/audio-waveform"
import { useTranslations } from "@/lib/use-translations"

function formatTime(seconds: number) {
  const whole = Math.floor(seconds)
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, "0")}`
}

function readDuration(element: HTMLAudioElement) {
  return Number.isFinite(element.duration) ? element.duration : 0
}

export function FeaturedAudio({ src, title, type, waveform }: {
  src: string
  title: string
  type?: string
  waveform?: number[]
}) {
  const audio = useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [error, setError] = useState(false)
  const { t } = useTranslations()
  const progress = duration ? time / duration : 0

  useEffect(() => {
    if (audio.current) setDuration(readDuration(audio.current))
  }, [src])

  function togglePlayback() {
    const element = audio.current
    if (!element) return
    if (!element.paused) {
      element.pause()
      return
    }
    element.play().catch(() => {
      if (element.error) setError(true)
    })
  }

  return (
    <div className="audio-item featured-audio">
      <audio
        ref={audio}
        src={src}
        preload="metadata"
        onDurationChange={({ currentTarget }) => setDuration(readDuration(currentTarget))}
        onTimeUpdate={({ currentTarget }) => setTime(currentTarget.currentTime)}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onVolumeChange={({ currentTarget }) => setMuted(currentTarget.muted)}
        onError={() => { setError(true); setPlaying(false) }}
      />
      <AudioWaveform waveform={waveform} progress={progress} />
      <div className="featured-audio-console">
        <button
          className="audio-play"
          type="button"
          aria-label={`${t(playing ? "pauseAudio" : "playAudio")} · ${title}`}
          disabled={error}
          onClick={togglePlayback}
        >
          {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
        </button>
        <div className="featured-audio-track">
          <div className="featured-audio-title">
            <p>{title}</p>
            {type && <span className="eyebrow track-type">{type}</span>}
          </div>
          {error ? <p role="status">{t("audioError")}</p> : (
            <div className="audio-progress">
              <input
                type="range"
                min={0}
                max={duration || 1}
                step="0.01"
                value={Math.min(time, duration)}
                disabled={!duration}
                aria-label={`${t("audioPosition")} · ${title}`}
                aria-valuetext={`${formatTime(time)} / ${formatTime(duration)}`}
                onChange={({ currentTarget }) => {
                  const element = audio.current
                  if (element) {
                    element.currentTime = currentTarget.valueAsNumber
                    setTime(element.currentTime)
                  }
                }}
              />
              <span>{formatTime(time)}{duration > 0 && ` / ${formatTime(duration)}`}</span>
            </div>
          )}
        </div>
        <button
          className="audio-volume"
          type="button"
          aria-label={t(muted ? "unmuteAudio" : "muteAudio")}
          disabled={error}
          onClick={() => { if (audio.current) audio.current.muted = !audio.current.muted }}
        >
          {muted ? <VolumeX aria-hidden="true" /> : <Volume2 aria-hidden="true" />}
        </button>
      </div>
    </div>
  )
}
