"use client"

import { useEffect, useId, useLayoutEffect, useRef, useState, type PointerEvent } from "react"
import { flushSync } from "react-dom"
import { ChevronDown } from "lucide-react"
import { Button } from "@workspace/ui/components/button"

import { Gallery } from "@/components/gallery"
import { FeaturedAudio } from "@/components/featured-audio"
import { SectionAmbience } from "@/components/section-ambience"
import { assetPath, type Project, type ProjectKind } from "@/lib/portfolio"
import { useTranslations } from "@/lib/use-translations"

type WorkItem = { project: Project; example: boolean }
type Filter = "all" | ProjectKind
type FilterView = { filter: Filter; transition?: "slide" | "fade" | "snapshot" | "enter-left" | "enter-right" }
const slideDuration = 460

const chapters = [
  { value: "game", label: "gameplayProgramming" },
  { value: "audio", label: "soundDesign" },
] as const

const filters = [
  { value: "all", label: "allWork" },
  { value: "game", label: "gameplay" },
  { value: "audio", label: "audio" },
] as const

export function WorkShowcase({ work, waveforms }: { work: WorkItem[]; waveforms: Record<string, number[]> }) {
  const [view, setView] = useState<FilterView>({ filter: "all" })
  const { filter, transition } = view
  const viewport = useRef<HTMLDivElement>(null)
  const requested = useRef<Filter>("all")
  const pendingSwap = useRef<{ cancel: () => void }>(null)
  const { t } = useTranslations()

  const availableChapters = chapters
    .map(({ value, label }) => ({
      value, label,
      items: work.filter(({ project }) => project.kind === value),
    }))
    .filter(({ items }) => items.length > 0)
  const visible = work.filter(({ project }) => filter === "all" || project.kind === filter)

  useLayoutEffect(() => {
    const container = viewport.current
    if (!container || typeof ResizeObserver === "undefined") return

    const panel = container.querySelector<HTMLElement>(filter === "all" ? ".work-chapter-track" : `[data-category="${filter}"]`)
    if (!panel) return

    const measure = () => container.style.setProperty("--work-panel-height", `${panel.getBoundingClientRect().height}px`)
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(panel)
    return () => observer.disconnect()
  }, [filter, work])

  useEffect(() => {
    if (!view.transition || view.transition === "snapshot") return
    const timer = window.setTimeout(() => {
      setView((current) => current === view ? { filter: current.filter } : current)
    }, slideDuration + 60)
    return () => window.clearTimeout(timer)
  }, [view])

  useEffect(() => () => {
    pendingSwap.current?.cancel()
    pendingSwap.current = null
  }, [])

  function selectFilter(next: Filter) {
    if (next === requested.current) return
    requested.current = next
    pendingSwap.current?.cancel()
    pendingSwap.current = null

    if (next === filter) {
      if (transition === "snapshot") setView({ filter })
      return
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduce || (filter !== "all" && next !== "all")) {
      setView({ filter: next, transition: reduce ? undefined : "slide" })
      return
    }

    const direction = next === "audio" ? -1 : filter === "audio" ? 1 : 0
    if (typeof document.startViewTransition === "function" && CSS.supports("selector(:active-view-transition-type(work-filter))")) {
      const types = ["work-filter"]
      if (direction) types.push(direction < 0 ? "work-to-audio" : "work-from-audio")
      const swap = document.startViewTransition({
        types,
        update: () => {
          if (pendingSwap.current === job) {
            flushSync(() => setView({ filter: next, transition: "snapshot" }))
          }
        },
      })
      const job = { cancel: () => swap.skipTransition() }
      pendingSwap.current = job

      const finish = () => {
        if (pendingSwap.current !== job) return
        pendingSwap.current = null
        setView((current) => current.filter === next ? { filter: next } : current)
      }
      void swap.ready.catch(() => {})
      void swap.finished.then(finish, finish)
      return
    }

    const track = viewport.current?.querySelector(".work-chapter-track")
    const incoming = direction < 0 ? "enter-right" : direction > 0 ? "enter-left" : "fade"
    if (!track?.animate) {
      setView({ filter: next, transition: incoming })
      return
    }

    const exit = track.animate([
      { opacity: getComputedStyle(track).opacity, translate: "0px" },
      { opacity: .28, translate: `${direction * 20}%` },
    ], {
      duration: direction ? 180 : 110,
      easing: "ease-out",
      fill: "forwards",
    })
    const job = { cancel: () => exit.cancel() }
    pendingSwap.current = job
    void exit.finished.then(() => {
      if (pendingSwap.current !== job) return
      pendingSwap.current = null
      flushSync(() => setView({ filter: next, transition: incoming }))
      exit.cancel()
    }, () => {})
  }

  return (
    <section className="work-section" id="projects" aria-labelledby="work-title">
      <SectionAmbience />
      <div className="shell section-space">
        <div className="section-heading work-heading" data-reveal>
          <h2 id="work-title">
            {t("workTitle") || "Selected work"}
          </h2>
          {availableChapters.length > 1 && (
            <div className="filters" data-active={filter} role="group" aria-label="Filter projects">
              {filters.map(({ value, label }) => (
                <Button
                  className="filter"
                  key={value}
                  variant="ghost"
                  type="button"
                  aria-pressed={value === filter}
                  onClick={() => selectFilter(value)}
                >
                  {t(label)}
                </Button>
              ))}
            </div>
          )}
        </div>
        <p className="sr-only" aria-live="polite">
          {visible.length} {visible.length === 1 ? "project" : "projects"} shown
        </p>
        <div className="work-chapters" data-filter={filter} data-transition={transition} ref={viewport}>
          <div className="work-chapter-track">
            {availableChapters.map(({ value, label, items }) => {
              const hidden = filter !== "all" && filter !== value
              const headingId = `work-${value}-title`

              return (
                <section
                  className="work-chapter"
                  key={value}
                  data-category={value}
                  aria-labelledby={headingId}
                  inert={hidden}
                >
                  <h3 className="work-chapter-title" id={headingId}>{t(label)}</h3>
                  <div className="work-card-grid">
                    {items.map(({ project, example }) => (
                      <WorkProject
                        key={project.title}
                        project={project}
                        example={example}
                        hidden={hidden}
                        waveforms={waveforms}
                      />
                    ))}
                  </div>
                </section>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

function positionCardLight(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== "mouse") return
  const card = event.currentTarget
  const bounds = card.getBoundingClientRect()
  card.style.setProperty("--card-light-x", `${event.clientX - bounds.left}px`)
  card.style.setProperty("--card-light-y", `${event.clientY - bounds.top}px`)
}

function WorkProject({
  project,
  example,
  hidden,
  waveforms,
}: WorkItem & { hidden: boolean; waveforms: Record<string, number[]> }) {
  const [expanded, setExpanded] = useState(false)
  const detailsId = useId()
  const mediaId = useId()
  const { t } = useTranslations()

  const tracks = (["bgm", "sfx"] as const)
    .flatMap((type) =>
      (project.audioTracks?.[type] ?? [])
        .filter(({ src }) => src)
        .map((track) => ({
          ...track,
          type,
          waveform: track.waveform?.length ? track.waveform : waveforms[track.src],
        })),
    )
  const gallery = project.gallery ?? []
  const [primaryTrack, ...extraTracks] = tracks
  const fallbackAudio = tracks.length === 0 ? project.audio : undefined
  const hasAudio = tracks.length > 0 || Boolean(fallbackAudio)
  const hasMedia = gallery.length > 0 || hasAudio
  const previewGallery = gallery.length > 0 && (project.kind === "game" || !hasAudio)
  const groupCategories = project.kind === "game" ? ["game programming", "gameplay programming"] : ["sound design", "audio design"]
  const hasDistinctCategory = !groupCategories.includes(project.category.toLowerCase())

  function renderTrack(track: (typeof tracks)[number], visible: boolean) {
    return (
      <FeaturedAudio
        key={`${track.type}:${track.src}`}
        src={assetPath(track.src)}
        title={track.title || project.title}
        type={track.type.toUpperCase()}
        waveform={track.waveform}
        active={!hidden && visible}
      />
    )
  }

  return (
    <article
      className="work-project"
      data-reveal
      data-expanded={expanded}
      onPointerMove={positionCardLight}
    >
      {hasMedia && (
        <div className="project-media" id={mediaId}>
          {gallery.length > 0 && (
            <div
              className={`project-gallery ${!expanded && previewGallery ? "preview-mode" : ""}`}
            >
              <Gallery
                images={gallery}
                title={project.title}
                autoplay={project.kind === "game"}
                overlayControls
              />
            </div>
          )}
          {hasAudio && (
            <div className="audio-group">
              {primaryTrack && renderTrack(primaryTrack, true)}
              {extraTracks.length > 0 && (
                <div className="project-disclosure" inert={!expanded}>
                  <div className="audio-group">
                    {extraTracks.map((track) => renderTrack(track, expanded))}
                  </div>
                </div>
              )}
              {fallbackAudio && (
                <FeaturedAudio
                  key={fallbackAudio}
                  src={assetPath(fallbackAudio)}
                  title={project.title}
                  waveform={waveforms[fallbackAudio]}
                  active={!hidden}
                />
              )}
            </div>
          )}
        </div>
      )}
      <div className="project-copy">
        {hasDistinctCategory && <p className="project-category">{project.category}</p>}
        <div className="project-heading">
          <h4 className="project-title">{project.title}</h4>
          {example && <span className="demo-label">{t("demo")}</span>}
        </div>
        <div>
          <p className="project-summary">{project.summary}</p>
          <Button
            className="project-toggle"
            variant="ghost"
            type="button"
            aria-label={`${expanded ? t("showLess") : t("viewDetails")} · ${project.title}`}
            aria-expanded={expanded}
            aria-controls={hasMedia ? `${detailsId} ${mediaId}` : detailsId}
            onClick={() => setExpanded((open) => !open)}
          >
            {expanded ? t("showLess") : t("viewDetails")}
            <ChevronDown aria-hidden="true" />
          </Button>
          <div className="project-disclosure" id={detailsId} inert={!expanded}>
            <div className="project-details">
              {(project.role || project.context) && (
                <dl className="project-facts">
                  {project.role && (
                    <div>
                      <dt>{example ? t("exampleRole") : t("myRole")}</dt>
                      <dd>{project.role}</dd>
                    </div>
                  )}
                  {project.context && (
                    <div>
                      <dt>{t("context")}</dt>
                      <dd>{project.context}</dd>
                    </div>
                  )}
                </dl>
              )}
              {!!project.tags?.length && (
                <ul className="tags">{project.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
              )}
              {project.url && (
                <a
                  className="text-link"
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t("viewProject")}
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}
