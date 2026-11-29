"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import { AudioLines, ChevronDown, ChevronLeft, ChevronRight, Gamepad2, Pause, Play } from "lucide-react"
import { Button } from "@workspace/ui/components/button"

import { assetPath, type GalleryImage, type Project, type ProjectKind } from "@/lib/portfolio"

type WorkItem = { project: Project; example: boolean }
type Filter = "all" | ProjectKind

const filters: { value: Filter; label: string }[] = [
  { value: "all", label: "All work" },
  { value: "game", label: "Game programming" },
  { value: "audio", label: "Sound design" },
]

export function WorkShowcase({ work }: { work: WorkItem[] }) {
  const [filter, setFilter] = useState<Filter>("all")
  const visible = work.filter(({ project }) => filter === "all" || project.kind === filter)

  return (
    <section className="work-section" id="projects" aria-labelledby="work-title">
      <div className="shell section-space">
        <div className="work-heading">
          <h2 id="work-title">Selected work</h2>
          <div className="filters" role="group" aria-label="Filter projects">
            {filters.map(({ value, label }) => (
              <Button
                className="filter"
                key={value}
                variant="ghost"
                type="button"
                aria-pressed={value === filter}
                onClick={() => setFilter(value)}
              >
                {label}
              </Button>
            ))}
          </div>
        </div>
        <p className="sr-only" aria-live="polite">{visible.length} {visible.length === 1 ? "project" : "projects"} shown</p>
        <div className="work-grid" data-single={visible.length === 1}>
          {work.map(({ project, example }) => (
            <ProjectCard
              key={`${project.kind}:${project.title}`}
              project={project}
              example={example}
              hidden={filter !== "all" && project.kind !== filter}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectCard({ project, example, hidden }: WorkItem & { hidden: boolean }) {
  const root = useRef<HTMLDetailsElement>(null)
  const Icon = project.kind === "game" ? Gamepad2 : AudioLines
  const groups = (["sfx", "bgm"] as const)
    .map((type) => ({ type, tracks: project.audioTracks?.[type]?.filter(({ src }) => src) ?? [] }))
    .filter(({ tracks }) => tracks.length)

  useEffect(() => {
    if (hidden) root.current?.querySelectorAll("audio").forEach((audio) => audio.pause())
  }, [hidden])

  return (
    <details
      ref={root}
      hidden={hidden}
      className="work-card"
      data-kind={project.kind}
      open={example || undefined}
      onToggle={(event) => {
        const card = event.currentTarget
        if (!card.open) card.querySelectorAll("audio").forEach((audio) => audio.pause())
      }}
    >
      <summary>
        <span className="project-icon"><Icon aria-hidden="true" /></span>
        <span className="project-heading">
          <span className="eyebrow">{project.category}</span>
          <span className="project-title" role="heading" aria-level={3}>{project.title}</span>
        </span>
        {example && <span className="demo-label">Demo</span>}
        <ChevronDown className="disclosure" aria-hidden="true" />
      </summary>

      <div className="project-body">
        {project.gallery && project.gallery.length > 0 && (
          <Gallery images={project.gallery} title={project.title} autoplay={project.kind === "game"} />
        )}
        <p>{project.summary}</p>
        {(project.role || project.context) && (
          <dl className="project-facts">
            {project.role && <div><dt>{example ? "Example role" : "My role"}</dt><dd>{project.role}</dd></div>}
            {project.context && <div><dt>Context</dt><dd>{project.context}</dd></div>}
          </dl>
        )}
        {groups.length > 0 ? (
          <div className="audio-groups">
            {groups.map(({ type, tracks }) => (
              <section className="audio-group" key={type} aria-label={type.toUpperCase()}>
                <h4 className="eyebrow"><AudioLines aria-hidden="true" /> {type.toUpperCase()}</h4>
                {tracks.map(({ title, src }) => (
                  <div className="audio-track" key={src}>
                    {title && <p>{title}</p>}
                    <audio controls preload="none" src={assetPath(src)} aria-label={`${title || project.title} (${type.toUpperCase()})`} />
                  </div>
                ))}
              </section>
            ))}
          </div>
        ) : project.audio && (
          <audio controls preload="none" src={assetPath(project.audio)} aria-label={`${project.title} audio`} />
        )}
        {project.tags && <ul className="tags">{project.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>}
        {project.url && <a className="text-link" href={project.url} target="_blank" rel="noopener noreferrer">View project</a>}
      </div>
    </details>
  )
}

function Gallery({ images, title, autoplay }: { images: GalleryImage[]; title: string; autoplay: boolean }) {
  const host = useRef<HTMLDivElement>(null)
  const swipe = useRef<{ x: number; y: number } | null>(null)
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [automatic, setAutomatic] = useState(false)
  const multiple = images.length > 1
  const current = images[index]!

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

  return (
    <div
      className="gallery"
      ref={host}
      role="group"
      aria-roledescription={multiple ? "carousel" : undefined}
      aria-label={`${title} images`}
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
          <Image key={current.src} src={assetPath(current.src)} alt={current.alt ?? ""} fill draggable={false} sizes="(max-width: 850px) 100vw, 60vw" />
        </div>
        {current.caption && <figcaption>{current.caption}</figcaption>}
      </figure>
      {multiple && (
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
      )}
    </div>
  )
}
