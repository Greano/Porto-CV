"use client"

import { useEffect, useId, useRef, useState } from "react"
import { AudioLines, ChevronDown, Gamepad2, Music2, Volume2 } from "lucide-react"
import { Button } from "@workspace/ui/components/button"

import { Gallery } from "@/components/gallery"
import { FeaturedAudio } from "@/components/featured-audio"
import { AudioWaveform } from "@/components/audio-waveform"
import { assetPath, type Project, type ProjectKind } from "@/lib/portfolio"
import { useTranslations } from "@/lib/use-translations"

type WorkItem = { project: Project; example: boolean }
type Filter = "all" | ProjectKind

const chapters: { value: ProjectKind; label: string }[] = [
  { value: "game", label: "Gameplay programming" },
  { value: "audio", label: "Sound design" },
]

const filters = [
  { value: "all", label: "allWork" },
  { value: "game", label: "gameplay" },
  { value: "audio", label: "audio" },
] as const

export function WorkShowcase({ work, waveforms }: { work: WorkItem[]; waveforms: Record<string, number[]> }) {
  const [filter, setFilter] = useState<Filter>("all")
  const { t } = useTranslations()

  const availableChapters = chapters
    .map((chapter) => ({
      ...chapter,
      items: work.filter(({ project }) => project.kind === chapter.value),
    }))
    .filter(({ items }) => items.length > 0)
  const visible = work.filter(({ project }) => filter === "all" || project.kind === filter)

  return (
    <section className="work-section" id="projects" aria-labelledby="work-title">
      <div className="shell section-space">
        <div className="section-heading work-heading" data-reveal>
          <h2 id="work-title">
            {t("workTitle") || "Selected work"}
          </h2>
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
                  {t(label)}
                </Button>
              ))}
            </div>
          )}
        </div>
        <p className="sr-only" aria-live="polite">
          {visible.length} {visible.length === 1 ? "project" : "projects"} shown
        </p>
        <div className="work-chapters" data-filter={filter}>
          {availableChapters.map(({ value, label, items }) => {
            const hidden = filter !== "all" && filter !== value
            const headingId = `work-${value}-title`

            return (
              <section
                className="work-chapter"
                key={value}
                hidden={hidden}
                data-reveal
                aria-labelledby={headingId}
              >
                <h3 className="eyebrow chapter-title" id={headingId}>
                  {label}
                </h3>
                {items.map(({ project, example }) => (
                  <WorkProject
                    key={project.title}
                    project={project}
                    example={example}
                    hidden={hidden}
                    chapterLabel={label}
                    waveforms={waveforms}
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

function WorkProject({
  project,
  example,
  hidden,
  chapterLabel,
  waveforms,
}: WorkItem & { hidden: boolean; chapterLabel: string; waveforms: Record<string, number[]> }) {
  const root = useRef<HTMLElement>(null)
  const [expanded, setExpanded] = useState(false)
  const detailsId = useId()
  const mediaId = useId()
  const { t } = useTranslations()

  const tracks = ([
    { type: "bgm", Icon: Music2 },
    { type: "sfx", Icon: Volume2 },
  ] as const)
    .flatMap(({ type, Icon }) =>
      (project.audioTracks?.[type] ?? [])
        .filter(({ src }) => src)
        .map((track) => ({
          ...track,
          type,
          Icon,
          waveform: track.waveform?.length ? track.waveform : waveforms[track.src],
        })),
    )
  const gallery = project.gallery ?? []
  const fallbackAudio = tracks.length === 0 ? project.audio : undefined
  const hasAudio = tracks.length > 0 || Boolean(fallbackAudio)
  const hasMedia = gallery.length > 0 || hasAudio
  const previewGallery = gallery.length > 0 && (project.kind === "game" || !hasAudio)
  const ProjectIcon = project.kind === "game" ? Gamepad2 : AudioLines
  const hasDistinctCategory = ![chapterLabel.toLowerCase(), "game programming", "audio design"]
    .includes(project.category.toLowerCase())

  useEffect(() => {
    root.current?.querySelectorAll("audio").forEach((audio) => {
      if (audio.closest("[hidden]")) audio.pause()
    })
  }, [hidden, expanded])

  return (
    <article
      className="work-project"
      data-expanded={expanded}
      ref={root}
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
              />
            </div>
          )}
          {hasAudio && (
            <div className="audio-group">
              {tracks.map((track, index) => index === 0 && !previewGallery ? (
                <FeaturedAudio
                  key={`${track.type}:${track.src}`}
                  src={assetPath(track.src)}
                  title={track.title || project.title}
                  type={track.type.toUpperCase()}
                  waveform={track.waveform}
                />
              ) : (
                <div key={`${track.type}:${track.src}`} className="audio-item" hidden={!expanded && index > 0}>
                  <div className="track-header">
                    <track.Icon aria-hidden="true" />
                    <p>{track.title || project.title}</p>
                    <span className="track-type eyebrow">
                      {track.type.toUpperCase()}
                    </span>
                  </div>
                  <TrackAudio
                    src={assetPath(track.src)}
                    label={`${track.title || project.title} (${track.type.toUpperCase()})`}
                    waveform={track.waveform}
                  />
                </div>
              ))}
              {fallbackAudio && (!previewGallery ? (
                <FeaturedAudio key={fallbackAudio} src={assetPath(fallbackAudio)} title={project.title} waveform={waveforms[fallbackAudio]} />
              ) : (
                <div className="audio-item">
                  <TrackAudio
                    src={assetPath(fallbackAudio)}
                    label={`${project.title} audio`}
                    waveform={waveforms[fallbackAudio]}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      )}
      <div className="project-copy">
        {hasDistinctCategory && <p className="eyebrow">{project.category}</p>}
        <div className="project-mast">
          <div className="project-heading">
            <ProjectIcon className="project-icon" aria-hidden="true" />
            <h4 className="project-title">{project.title}</h4>
            {example && <span className="demo-label">{t("demo")}</span>}
          </div>
          <Button
            className="project-toggle"
            variant="ghost"
            type="button"
            aria-expanded={expanded}
            aria-controls={hasMedia ? `${detailsId} ${mediaId}` : detailsId}
            onClick={() => setExpanded((open) => !open)}
          >
            {expanded ? t("showLess") : t("viewDetails")}{" "}
            <ChevronDown aria-hidden="true" />
          </Button>
        </div>
        <p className="project-summary">{project.summary}</p>
        <div className="project-details" id={detailsId} hidden={!expanded}>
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
    </article>
  )
}

function TrackAudio({ src, label, waveform }: { src: string; label: string; waveform?: number[] }) {
  const [progress, setProgress] = useState(0)

  return (
    <>
      <AudioWaveform waveform={waveform} progress={progress} />
      <audio
        controls
        preload="none"
        src={src}
        aria-label={label}
        className="audio-player"
        onTimeUpdate={({ currentTarget: { currentTime, duration } }) => {
          setProgress(Number.isFinite(duration) && duration > 0 ? currentTime / duration : 0)
        }}
      />
    </>
  )
}
