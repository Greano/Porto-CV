"use client"

import Link from "next/link"
import { ArrowLeft, Download, Mail } from "lucide-react"
import { buttonVariants } from "@workspace/ui/components/button"

import { LanguageToggle } from "@/components/language-toggle"
import { cvDownload, getCv } from "@/lib/cv"
import { assetPath } from "@/lib/portfolio"
import { useTranslations } from "@/lib/use-translations"

export function CvClient() {
  const { t, language } = useTranslations()
  const cv = getCv(language)
  const download = cvDownload(language)

  return (
    <main className="shell cv-page" lang={language}>
      <div className="cv-toolbar">
        <Link className="cv-back" href="/#about"><ArrowLeft aria-hidden="true" /> {t("backToPortfolio")}</Link>
        <div className="actions">
          <LanguageToggle />
          <a className={buttonVariants({ className: "action-primary" })} href={download.href} download={download.filename}>
            <Download aria-hidden="true" /> {t("downloadCv")}
          </a>
        </div>
      </div>
      <article className="cv-panel" aria-labelledby="cv-name">
        <header className="cv-header">
          <h1 id="cv-name">{cv.name}</h1>
          <p>{cv.role}</p>
          <a className="cv-email" href={`mailto:${cv.email}`}><Mail aria-hidden="true" /> {cv.email}</a>
        </header>
        <div className="cv-body">
          <section className="cv-section" aria-labelledby="cv-profile">
            <h2 id="cv-profile">{cv.profileTitle}</h2>
            <p>{cv.profile}</p>
          </section>
          {cv.skills.length > 0 && (
            <section className="cv-section" aria-labelledby="cv-skills">
              <h2 id="cv-skills">{cv.skillsTitle}</h2>
              <ul className="tags">{cv.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
            </section>
          )}
          {cv.sections.map(({ id, title, entries }) => (
            <section className="cv-section" aria-labelledby={`cv-${id}`} key={id}>
              <h2 id={`cv-${id}`}>{title}</h2>
              <ul className="cv-entries">
                {entries.map((entry) => (
                  <li key={`${entry.title}:${entry.meta ?? ""}`}>
                    <h3>{entry.url ? <a className="text-link" href={assetPath(entry.url)}>{entry.title}</a> : entry.title}</h3>
                    {entry.meta && <p className="cv-meta">{entry.meta}</p>}
                    {entry.description && <p>{entry.description}</p>}
                    {entry.certificate && (
                      <a className="text-link" href={assetPath(entry.certificate)} target="_blank" rel="noopener noreferrer">
                        {t("viewCertificate")}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </article>
    </main>
  )
}
