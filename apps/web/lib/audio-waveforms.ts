import { readFile } from "node:fs/promises"
import path from "node:path"
import decodeMp3 from "@audio/decode-mp3"
import decodeWav from "@audio/decode-wav"

import type { Project } from "@/lib/portfolio"

function measureWaveform(channels: Float32Array[]) {
  const frames = channels[0]?.length ?? 0
  const barCount = Math.min(88, frames)
  const levels = Array.from({ length: barCount }, (_, index) => {
    const start = Math.floor(index * frames / barCount)
    const end = Math.floor((index + 1) * frames / barCount)
    const step = Math.ceil((end - start) / 2048)
    let energy = 0
    let count = 0

    for (const samples of channels) {
      for (let frame = start; frame < end; frame += step) {
        energy += samples[frame]! ** 2
        count++
      }
    }

    return Math.sqrt(energy / count)
  })
  const peak = Math.max(...levels)

  return levels.map((level) => peak > 0 ? Math.max(4, Math.round(level / peak * 100)) : 4)
}

function localAudioPath(publicDir: string, src: string) {
  if (/^(?:[a-z][a-z\d+.-]*:|\/\/|#|\?)/i.test(src)) return

  const pathname = decodeURIComponent(src.split(/[?#]/, 1)[0]!)
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH
  const local = basePath && pathname.startsWith(`${basePath}/`) ? pathname.slice(basePath.length) : pathname
  const file = path.resolve(publicDir, local.replace(/^(?:\.\/|\/)+/, ""))
  const relative = path.relative(publicDir, file)
  if (relative === ".." || relative.startsWith(`..${path.sep}`) || path.isAbsolute(relative)) return
  return file
}

export async function getWaveforms(projects: Project[]) {
  const sources = new Set<string>()
  for (const project of projects) {
    const tracks = [...(project.audioTracks?.bgm ?? []), ...(project.audioTracks?.sfx ?? [])].filter(({ src }) => src)
    for (const track of tracks) {
      if (!track.waveform?.length) sources.add(track.src)
    }
    if (!tracks.length && project.audio) sources.add(project.audio)
  }

  const publicDir = path.resolve("public")
  const waveforms: Record<string, number[]> = {}

  for (const src of sources) {
    try {
      const file = localAudioPath(publicDir, src)
      if (!file) continue

      const extension = path.extname(file).toLowerCase()
      if (extension !== ".wav" && extension !== ".mp3") continue

      const bytes = await readFile(file)
      const audio = extension === ".wav" ? decodeWav(bytes) : await decodeMp3(bytes)
      const levels = measureWaveform(audio.channelData)
      if (levels.length) waveforms[src] = levels
    } catch {
      console.warn(`Unable to generate a waveform for ${src}`)
    }
  }

  return waveforms
}
