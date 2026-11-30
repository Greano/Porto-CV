"use client"

import Image from "next/image"
import Link from "next/link"
import { useEffect, useRef } from "react"
import { ArrowRight, ArrowUp, ArrowUpRight, Code2, Download, FileText, GraduationCap, Mail, Mic2 } from "lucide-react"
import { buttonVariants } from "@workspace/ui/components/button"

import { ArtworkPointer } from "@/components/artwork-pointer"
import { Gallery } from "@/components/gallery"
import SplitText from "@/components/SplitText"
import { LanguageToggle } from "@/components/language-toggle"
import { WorkShowcase } from "@/components/work-showcase"
import { cvDownload, formatAcademicPeriod, formatCertificationDates } from "@/lib/cv"
import { useTranslations, useSectionTitles } from "@/lib/use-translations"
import { assetPath, portfolio, publishedProjects } from "@/lib/portfolio"

const {
  name, email, github, itch, featuredImage, featuredImageAlt,
  featuredImageCaption, about, skills, education, certifications, academicExperience, awards, activities,
  examples, publications, talks,
} = portfolio

const work = [
  ...publishedProjects.map((project) => ({ project, example: false })),
  ...examples
    .filter(({ kind }) => !publishedProjects.some((project) => project.kind === kind))
    .map((project) => ({ project, example: true })),
]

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

export default function PageClient() {
  const main = useRef<HTMLElement>(null)
  const { t, language } = useTranslations()
  const titles = useSectionTitles(publications.length, talks.length)
  const download = cvDownload(language)

  useEffect(() => {
    const content = main.current
    if (!content || !("IntersectionObserver" in window)) return

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        if (!reducedMotion.matches && !entry.target.matches(":focus-within")) {
          entry.target.classList.add("reveal-in-view")
        }
        observer.unobserve(entry.target)
      }
    })

    function clearReveal(event: AnimationEvent) {
      if (event.animationName === "section-reveal" && event.target instanceof Element) {
        event.target.classList.remove("reveal-in-view")
      }
    }

    content.addEventListener("animationend", clearReveal)
    content.addEventListener("animationcancel", clearReveal)
    for (const element of content.querySelectorAll("[data-reveal]")) {
      if (element.getBoundingClientRect().top >= window.innerHeight) observer.observe(element)
    }

    return () => {
      observer.disconnect()
      content.removeEventListener("animationend", clearReveal)
      content.removeEventListener("animationcancel", clearReveal)
    }
  }, [])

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
            <a href="#projects">{t("work")}</a>
            {researchAndTalks.length > 0 && <a href="#research">{titles.researchTitle}</a>}
            <a href="#about">{t("about")}</a>
            <a className="nav-contact" href="#contact">{t("contact")}</a>
            <LanguageToggle />
          </nav>
        </div>
      </header>

      <main id="main" ref={main}>
        <section className="hero" aria-label="Introduction">
          <figure className="hero-frame">
            <ArtworkPointer>
              <Image
                src={assetPath(featuredImage || "assets/showcase-concept.jpg")}
                alt={featuredImage ? featuredImageAlt : "An explorer faces a blue-lit circular opening in a concrete hall"}
                fill
                loading="eager"
                fetchPriority="high"
                sizes="100vw"
              />
            </ArtworkPointer>
            {(!featuredImage || featuredImageCaption) && (
              <figcaption className="shell">
                {featuredImage ? featuredImageCaption : "Environment concept · portfolio demo"}
              </figcaption>
            )}
          </figure>
          <div className="shell hero-layout">
            <div className="hero-copy">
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
              <p className="hero-role">{t("role")}</p>
              <div className="actions">
                <a className={buttonVariants({ className: "action-primary" })} href="#projects">
                  {t("exploreWorkBtn")} <ArrowRight aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>

        <WorkShowcase work={work} />

        {researchAndTalks.length > 0 && (
          <section className="research-section cinematic-section" id="research" aria-labelledby="research-title">
            <div className="shell section-space">
              <div className="section-heading" data-reveal>
                <h2 id="research-title">{titles.researchTitle}</h2>
              </div>
              <ul className="research-list">
                {researchAndTalks.map(({ title, kind, Icon, details, description, url, example, gallery }) => {
                  const metadata = details.filter(Boolean).join(" · ")
                  const poster = gallery?.length === 1 ? gallery[0] : undefined

                  return (
                    <li key={`${kind}:${title}:${metadata}`} className="research-entry" data-kind={kind} data-reveal>
                      {!!gallery?.length && (
                        <div className="research-gallery">
                          {poster ? (
                            <figure>
                              <a
                                className="research-poster"
                                href={assetPath(poster.src)}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${t("openPoster")} · ${title}`}
                              >
                                <Image
                                  src={assetPath(poster.src)}
                                  alt={poster.alt ?? ""}
                                  fill
                                  sizes="(max-width: 640px) 35vw, 256px"
                                />
                                <ArrowUpRight aria-hidden="true" />
                              </a>
                              {poster.caption && <figcaption className="research-gallery-caption">{poster.caption}</figcaption>}
                            </figure>
                          ) : (
                            <Gallery images={gallery} title={title} layout="poster" />
                          )}
                        </div>
                      )}
                      <div className="research-entry-details">
                        <span className="research-icon"><Icon aria-hidden="true" /></span>
                        {metadata && <p className="research-meta">{metadata}</p>}
                        <div className="project-heading">
                          <h3>{url ? <a className="text-link" href={assetPath(url)}>{title}</a> : title}</h3>
                          {example && <span className="demo-label">{t("demo")}</span>}
                        </div>
                        {description && <p>{description}</p>}
                      </div>
                    </li>
                  )
                })}
              </ul>
            </div>
          </section>
        )}

        <section className="cinematic-section" id="about" aria-labelledby="about-title">
          <div className="shell section-space">
            <div className="section-heading" data-reveal>
              <h2 id="about-title">{t("about")}</h2>
            </div>
            <div className="profile-grid">
              <article className="profile-card profile-main" data-reveal>
                <Code2 aria-hidden="true" />
                <h3>{t("aboutMe")}</h3>
                <p>{about[language]}</p>
                <h4>{t("skillsAndTools")}</h4>
                <ul className="tags">{skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
              </article>
              <article className="profile-card" data-reveal>
                <GraduationCap aria-hidden="true" />
                <h3>{t("educationCV")}</h3>
                <ul className="education">
                  {education.map(({ title, description, url }) => (
                    <li key={title}>
                      {url ? <a className="text-link" href={url}>{title}</a> : title}
                      {description && <p>{description}</p>}
                    </li>
                  ))}
                </ul>
                {certifications.length > 0 && (
                  <>
                    <h4>{t("certifications")}</h4>
                    <ul className="education">
                      {certifications.map((certification) => (
                        <li key={certification.title}>
                          <strong>{certification.title}</strong>
                          <p>{certification.issuer} · {formatCertificationDates(certification, language)}</p>
                          {certification.certificate && (
                            <a className="text-link" href={assetPath(certification.certificate)} target="_blank" rel="noopener noreferrer">
                              {t("viewCertificate")}
                            </a>
                          )}
                        </li>
                      ))}
                    </ul>
                  </>
                )}
                <div className="actions cv-profile-actions">
                  <Link className={buttonVariants({ className: "action-primary" })} href="/cv">
                    <FileText aria-hidden="true" /> {t("viewCv")}
                  </Link>
                  <a className={buttonVariants({ variant: "outline", className: "action-outline" })} href={download.href} download={download.filename}>
                    <Download aria-hidden="true" /> {t("downloadCv")}
                  </a>
                </div>
              </article>
            </div>
          </div>
        </section>

        {[
          { id: "achievements", title: titles.awardsTitle, entries: awards },
          { id: "experience", title: titles.experienceTitle, entries: activities },
        ].map(({ id, title, entries }) => (entries.length > 0 || (id === "experience" && academicExperience.length > 0)) && (
          <section className="cinematic-section" key={id} id={id} aria-labelledby={`${id}-title`}>
            <div className="shell section-space">
              <div className="section-heading" data-reveal>
                <h2 id={`${id}-title`}>{title}</h2>
              </div>
              <ul className="record-list">
                {id === "experience" && academicExperience.map(({ institution, unit, roles }) => (
                  <li className="academic-record" key={institution} data-reveal>
                    <h3>{institution}</h3>
                    <p>{unit[language]}</p>
                    <ol className="academic-roles">
                      {roles.map((role) => (
                        <li key={role.title.en}>
                          <h4>{role.title[language]}</h4>
                          <p>{formatAcademicPeriod(role, language)}</p>
                          {role.certificate && (
                            <a className="text-link" href={assetPath(role.certificate)} target="_blank" rel="noopener noreferrer">
                              {t("viewCertificate")}
                            </a>
                          )}
                        </li>
                      ))}
                    </ol>
                  </li>
                ))}
                {entries.map((entry) => (
                  <li key={entry.title} data-reveal>
                    <h3>{entry.url ? <a className="text-link" href={entry.url}>{entry.title}</a> : entry.title}</h3>
                    {entry.description && <p>{entry.description}</p>}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}

        <section className="contact-section" id="contact" aria-labelledby="contact-title">
          <div className="shell section-space contact-panel" data-reveal>
            <div className="contact-copy">
              <h2 id="contact-title">{titles.contactTitle}</h2>
              <p>{t("gameProgrammingAudio")}</p>
            </div>
            <div className="actions">
              <a className={buttonVariants({ className: "action-primary" })} href={`mailto:${email}`}>
                <Mail aria-hidden="true" /> {t("sendEmail")} <ArrowUpRight aria-hidden="true" />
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

      <footer className="footer-band">
        <div className="shell site-footer">
          <span>© {name}</span>
          <a href="#home">{t("backToTop")} <ArrowUp aria-hidden="true" /></a>
        </div>
      </footer>
    </>
  )
}
