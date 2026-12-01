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

export function FeaturedAudio({ src, title, type, waveform, active = true }: {
  src: string
  title: string
  type?: string
  waveform?: number[]
  active?: boolean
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

  useEffect(() => {
    if (!active) audio.current?.pause()
  }, [active])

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

  function seekTo(nextTime: number) {
    const element = audio.current
    if (!element || !readDuration(element)) return
    element.currentTime = nextTime
    setTime(element.currentTime)
  }

  return (
    <div className="audio-item featured-audio">
      <audio
        ref={audio}
        src={src}
        preload={active ? "metadata" : "none"}
        onDurationChange={({ currentTarget }) => setDuration(readDuration(currentTarget))}
        onTimeUpdate={({ currentTarget }) => setTime(currentTarget.currentTime)}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onVolumeChange={({ currentTarget }) => setMuted(currentTarget.muted)}
        onError={() => { setError(true); setPlaying(false) }}
      />
      <AudioWaveform
        waveform={waveform}
        progress={progress}
        seek={{
          duration: error ? 0 : duration,
          time,
          label: `${t("audioPosition")} · ${title}`,
          valueText: `${formatTime(time)} / ${formatTime(duration)}`,
          onSeek: seekTo,
        }}
      />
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
            <p className="audio-time">{formatTime(time)}{duration > 0 && ` / ${formatTime(duration)}`}</p>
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
