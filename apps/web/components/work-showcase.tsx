"use client"

import { useEffect, useId, useRef, useState } from "react"
import { ChevronDown, Music2, Volume2 } from "lucide-react"
import { Button } from "@workspace/ui/components/button"

import { Gallery } from "@/components/gallery"
import { assetPath, type Project, type ProjectKind } from "@/lib/portfolio"

type WorkItem = { project: Project; example: boolean }
type Filter = "all" | ProjectKind

const chapters: { value: ProjectKind; label: string }[] = [
  { value: "game", label: "Gameplay programming" },
  { value: "audio", label: "Sound design" },
]

const filters: { value: Filter; label: string }[] = [
  { value: "all", label: "All work" },
  { value: "game", label: "Gameplay" },
  { value: "audio", label: "Audio" },
]

export function WorkShowcase({ work }: { work: WorkItem[] }) {
  const [filter, setFilter] = useState<Filter>("all")
  const availableChapters = chapters
    .map((chapter) => ({ ...chapter, items: work.filter(({ project }) => project.kind === chapter.value) }))
    .filter(({ items }) => items.length > 0)
  const visible = work.filter(({ project }) => filter === "all" || project.kind === filter)

  return (
    <section className="work-section" id="projects" aria-labelledby="work-title">
      <div className="shell section-space">
        <div className="work-heading">
          <h2 id="work-title">Selected work</h2>
          {availableChapters.length > 1 && (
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
          )}
        </div>
        <p className="sr-only" aria-live="polite">{visible.length} {visible.length === 1 ? "project" : "projects"} shown</p>
        <div className="work-chapters">
          {availableChapters.map(({ value, label, items }) => {
            const hidden = filter !== "all" && filter !== value
            const headingId = `work-${value}-title`

            return (
              <section className="work-chapter" key={value} hidden={hidden} aria-labelledby={headingId}>
                <h3 className="eyebrow chapter-title" id={headingId}>{label}</h3>
                {items.map(({ project, example }) => (
                  <WorkProject
                    key={project.title}
                    project={project}
                    example={example}
                    hidden={hidden}
                    chapterLabel={label}
                  />
                ))}
              </section>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function WorkProject({ project, example, hidden, chapterLabel }: WorkItem & { hidden: boolean; chapterLabel: string }) {
  const root = useRef<HTMLElement>(null)
  const [expanded, setExpanded] = useState(false)
  const detailsId = useId()
  const mediaId = useId()
  const tracks = ([
    { type: "bgm", Icon: Music2 },
    { type: "sfx", Icon: Volume2 },
  ] as const).flatMap(({ type, Icon }) =>
    (project.audioTracks?.[type] ?? [])
      .filter(({ src }) => src)
      .map((track) => ({ ...track, type, Icon })),
  )
  const gallery = project.gallery ?? []
  const fallbackAudio = tracks.length === 0 ? project.audio : undefined
  const hasAudio = tracks.length > 0 || Boolean(fallbackAudio)
  const hasMedia = gallery.length > 0 || hasAudio
  const previewGallery = gallery.length > 0 && (project.kind === "game" || !hasAudio)
  const hasDistinctCategory = ![chapterLabel.toLowerCase(), "game programming", "audio design"]
    .includes(project.category.toLowerCase())

  useEffect(() => {
    root.current?.querySelectorAll("audio").forEach((audio) => {
      if (audio.closest("[hidden]")) audio.pause()
    })
  }, [hidden, expanded])

  return (
    <article className="work-project" data-has-media={hasMedia} data-expanded={expanded} ref={root}>
      <div className="project-copy">
        {hasDistinctCategory && <p className="eyebrow">{project.category}</p>}
        <div className="project-heading">
          <h4 className="project-title">{project.title}</h4>
          {example && <span className="demo-label">Demo</span>}
        </div>
        <p className="project-summary">{project.summary}</p>
        <Button
          className="project-toggle"
          variant="outline"
          type="button"
          aria-expanded={expanded}
          aria-controls={hasMedia ? `${detailsId} ${mediaId}` : detailsId}
          onClick={() => setExpanded((open) => !open)}
        >
          {expanded ? "Show less" : "View project details"} <ChevronDown aria-hidden="true" />
        </Button>
        <div className="project-details" id={detailsId} hidden={!expanded}>
          {(project.role || project.context) && (
            <dl className="project-facts">
              {project.role && <div><dt>{example ? "Example role" : "My role"}</dt><dd>{project.role}</dd></div>}
              {project.context && <div><dt>Context</dt><dd>{project.context}</dd></div>}
            </dl>
          )}
          {!!project.tags?.length && <ul className="tags">{project.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>}
          {project.url && <a className="text-link" href={project.url} target="_blank" rel="noopener noreferrer">View project</a>}
        </div>
      </div>

      {hasMedia && (
        <div className="project-media" id={mediaId}>
          {gallery.length > 0 && (
            <div hidden={!expanded && !previewGallery}>
              <Gallery images={gallery} title={project.title} autoplay={project.kind === "game"} />
            </div>
          )}
          {hasAudio && (
            <div className="audio-groups" hidden={!expanded && previewGallery}>
              {tracks.map(({ type, Icon, title, src }, index) => (
                <div className="audio-track" key={`${type}:${src}`} hidden={!expanded && index > 0}>
                  <div className="track-heading">
                    <Icon aria-hidden="true" />
                    <h5>{title || project.title}</h5>
                    <span className="eyebrow">{type.toUpperCase()}</span>
                  </div>
                  <audio controls preload="none" src={assetPath(src)} aria-label={`${title || project.title} (${type.toUpperCase()})`} />
                </div>
              ))}
              {fallbackAudio && (
                <audio controls preload="none" src={assetPath(fallbackAudio)} aria-label={`${project.title} audio`} />
              )}
            </div>
          )}
        </div>
      )}
    </article>
  )
}
