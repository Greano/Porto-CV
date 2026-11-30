import Image from "next/image"
import { AudioLines, Code2, FileText, GraduationCap, Mail, Mic2 } from "lucide-react"
import { buttonVariants } from "@workspace/ui/components/button"
import { BentoGrid } from "@workspace/ui/components/ui/bento-grid"

import { ArtworkPointer } from "@/components/artwork-pointer"
import { Gallery } from "@/components/gallery"
import SplitText from "@/components/SplitText"
import { WorkShowcase } from "@/components/work-showcase"
import { assetPath, portfolio } from "@/lib/portfolio"

const {
  name, email, github, itch, heroBio, featuredImage, featuredImageAlt,
  featuredImageCaption, about, skills, education, awards, activities,
  professionalCv, academicCv, projects, examples, publications, talks,
} = portfolio

const officialProjects = projects.filter(({ title }) => title.trim() && !title.trim().startsWith("["))
const work = [
  ...officialProjects.map((project) => ({ project, example: false })),
  ...examples
    .filter(({ kind }) => !officialProjects.some((project) => project.kind === kind))
    .map((project) => ({ project, example: true })),
]

const cvLinks = [
  { title: "Professional CV", url: professionalCv },
  { title: "Academic CV", url: academicCv },
].filter(({ url }) => url)

const socials = [
  { title: "GitHub", url: github, placeholder: "https://github.com" },
  { title: "itch.io", url: itch, placeholder: "https://itch.io" },
].filter(({ url, placeholder }) => url && url !== placeholder)

const researchAndTalks = [
  ...publications.map((entry) => ({
    ...entry, kind: "publication", Icon: FileText, details: [entry.venue, entry.year], example: false, gallery: [],
  })),
  ...talks.map((entry) => ({
    ...entry, kind: "talk", Icon: Mic2, details: [entry.role, entry.event, entry.year],
  })),
]

const researchTitle = publications.length
  ? (talks.length ? "Research & talks" : "Publications")
  : "Talks"

export default function Page() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="masthead" id="home">
        <div className="shell masthead-inner">
          <a className="brand" href="#home">
            <span className="brand-mark" aria-hidden="true">DP</span>
            <span>{name}</span>
          </a>
          <nav aria-label="Main navigation">
            <a href="#projects">Work</a>
            {researchAndTalks.length > 0 && <a href="#research">{researchTitle}</a>}
            <a href="#about">About &amp; CV</a>
            <a className="nav-contact" href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="hero" aria-label="Introduction">
          <div className="shell hero-layout">
            <div className="hero-copy">
              <p className="eyebrow hero-role">Gameplay programmer <span>&amp;</span> audio designer</p>
              <SplitText
                text={name}
                tag="h1"
                className="hero-title"
                textAlign="left"
                splitType="words"
                trigger="load"
                effect="rise"
                duration={0.55}
                delay={65}
              />
              <p className="hero-bio">{heroBio}</p>
              <div className="actions">
                <a className={buttonVariants({ className: "action-primary" })} href="#projects">Explore work</a>
                <a className={buttonVariants({ variant: "outline", className: "action-outline" })} href="#about">About &amp; CV</a>
              </div>
            </div>
            <figure className="hero-frame">
              <ArtworkPointer>
                <Image
                  src={assetPath(featuredImage || "assets/showcase-concept.jpg")}
                  alt={featuredImage ? featuredImageAlt : "An explorer faces a blue-lit circular opening in a concrete hall"}
                  fill
                  loading="eager"
                  fetchPriority="high"
                  sizes="(max-width: 850px) 100vw, 55vw"
                />
              </ArtworkPointer>
              {(!featuredImage || featuredImageCaption) && (
                <figcaption>
                  <span className="caption-line" aria-hidden="true" />
                  {featuredImage ? featuredImageCaption : "Environment concept · portfolio demo"}
                </figcaption>
              )}
            </figure>
          </div>
        </section>

        <WorkShowcase work={work} />

        {researchAndTalks.length > 0 && (
          <section className="research-section" id="research" aria-labelledby="research-title">
            <div className="shell section-space research-layout">
              <h2 id="research-title">{researchTitle}</h2>
              <ul className="research-list">
                {researchAndTalks.map(({ title, kind, Icon, details, description, url, example, gallery }) => {
                  const metadata = details.filter(Boolean).join(" · ")

                  return (
                    <li key={`${kind}:${title}:${metadata}`} className="research-entry" data-kind={kind}>
                      {gallery && gallery.length > 0 && (
                        <div className="research-gallery">
                          <Gallery images={gallery} title={title} layout="poster" />
                        </div>
                      )}
                      <div className="research-entry-details">
                        <span className="research-icon"><Icon aria-hidden="true" /></span>
                        <div>
                          <div className="project-heading">
                            <h3>{url ? <a className="text-link" href={assetPath(url)}>{title}</a> : title}</h3>
                            {example && <span className="demo-label">Demo</span>}
                          </div>
                          {metadata && <p className="research-meta">{metadata}</p>}
                          {description && <p>{description}</p>}
                        </div>
                      </div>
                    </li>
                  )
                })}
              </ul>
            </div>
          </section>
        )}

        <section className="shell profile section-space" id="about" aria-labelledby="about-title">
          <h2 id="about-title">About &amp; CV</h2>
          <BentoGrid className="profile-grid">
            <article className="profile-card">
              <Code2 aria-hidden="true" />
              <h3>About me</h3>
              <p>{about}</p>
              <h4>Skills &amp; tools</h4>
              <ul className="tags">{skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
            </article>
            <article className="profile-card">
              <GraduationCap aria-hidden="true" />
              <h3>Education &amp; CV</h3>
              <ul className="education">
                {education.map(({ title, description, url }) => (
                  <li key={title}>
                    {url ? <a className="text-link" href={url}>{title}</a> : title}
                    {description && <p>{description}</p>}
                  </li>
                ))}
              </ul>
              {cvLinks.length > 0 ? (
                <div className="actions">
                  {cvLinks.map(({ title, url }) => (
                    <a key={title} className={buttonVariants({ variant: "outline", className: "action-outline" })} href={assetPath(url)} download>
                      {title}
                    </a>
                  ))}
                </div>
              ) : <p className="cv-note">CV downloads will be available here.</p>}
            </article>
          </BentoGrid>
        </section>

        {[
          { id: "achievements", title: "Awards & competitions", entries: awards },
          { id: "experience", title: "Experience & activities", entries: activities },
        ].map(({ id, title, entries }) => entries.length > 0 && (
          <section className="shell section-space" key={id} id={id} aria-labelledby={`${id}-title`}>
            <h2 id={`${id}-title`}>{title}</h2>
            <BentoGrid className="profile-grid">
              {entries.map((entry) => (
                <article className="profile-card" key={entry.title}>
                  <h3>{entry.url ? <a className="text-link" href={entry.url}>{entry.title}</a> : entry.title}</h3>
                  {entry.description && <p>{entry.description}</p>}
                </article>
              ))}
            </BentoGrid>
          </section>
        ))}

        <section className="shell section-space" id="contact" aria-labelledby="contact-title">
          <div className="contact-panel">
            <div>
              <AudioLines aria-hidden="true" />
              <h2 id="contact-title">Get in touch</h2>
              <p>For game programming, audio collaborations, and research.</p>
            </div>
            <div className="actions">
              <a className={buttonVariants({ className: "action-primary" })} href={`mailto:${email}`}>
                <Mail aria-hidden="true" /> Send email
              </a>
              {socials.map(({ title, url }) => (
                <a key={title} className={buttonVariants({ variant: "outline", className: "action-outline" })} href={url} target="_blank" rel="noopener noreferrer">
                  {title}
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="shell site-footer">
        <span>© {name}</span>
        <a href="#home">Back to top</a>
      </footer>
    </>
  )
}
