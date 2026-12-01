import { assetPath, portfolio, publishedProjects, type AcademicRole, type Certification, type WorkExperience } from "@/lib/portfolio"
import { translations, type Language } from "@/lib/translations"

type CvEntry = { title: string; meta?: string; description?: string; url?: string; certificate?: string }
type CvSection = { id: string; title: string; entries: CvEntry[] }

export function formatCertificationDates({ issuedOn, expiresOn }: Certification, language: Language) {
  const labels = translations[language]
  const formatter = new Intl.DateTimeFormat(language === "id" ? "id-ID" : "en-GB", {
    dateStyle: "long",
    timeZone: "UTC",
  })
  const issued = `${labels.issuedOn} ${formatter.format(new Date(issuedOn))}`
  return expiresOn ? `${issued} · ${labels.validThrough} ${formatter.format(new Date(expiresOn))}` : issued
}

export function formatAcademicPeriod(role: AcademicRole, language: Language) {
  const labels = translations[language]
  return `${role.semester === "even" ? labels.evenSemester : labels.oddSemester} ${role.academicYear}`
}

export function formatWorkPeriod({ startMonth, endMonth }: WorkExperience, language: Language) {
  const formatter = new Intl.DateTimeFormat(language === "id" ? "id-ID" : "en-GB", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  })
  const start = formatter.format(new Date(`${startMonth}-01`))
  return endMonth && endMonth !== startMonth
    ? `${start} – ${formatter.format(new Date(`${endMonth}-01`))}`
    : start
}

export function cvDownload(language: Language) {
  const name = portfolio.name.trim().replace(/\s+/g, "-")
  return { href: assetPath(`cv/${language}.pdf`), filename: `${name}-CV-${language.toUpperCase()}.pdf` }
}

export function getCv(language: Language) {
  const labels = translations[language]
  const sections: CvSection[] = [
    {
      id: "experience",
      title: labels.experienceActivities,
      entries: [
        ...portfolio.workExperience.map((experience) => ({
          title: experience.title[language],
          meta: `${experience.organization} · ${formatWorkPeriod(experience, language)}`,
          description: experience.description[language],
          certificate: experience.certificate,
        })),
        ...portfolio.academicExperience.flatMap(({ institution, unit, roles }) => roles.map((role) => ({
          title: role.title[language],
          meta: `${institution} · ${formatAcademicPeriod(role, language)}`,
          description: unit[language],
        }))),
        ...portfolio.activities,
      ],
    },
    {
      id: "certifications",
      title: labels.certifications,
      entries: portfolio.certifications.map((certification) => ({
        title: certification.title,
        meta: certification.issuer,
        description: formatCertificationDates(certification, language),
      })),
    },
    { id: "education", title: labels.education, entries: portfolio.education },
    {
      id: "projects",
      title: labels.workTitle,
      entries: publishedProjects.map(({ title, role, context, summary, url }) => ({
        title,
        meta: [role, context].filter(Boolean).join(" · "),
        description: summary,
        url,
      })),
    },
    {
      id: "talks",
      title: labels.talks,
      entries: portfolio.talks.filter(({ example }) => !example).map((talk) => ({
        ...talk,
        meta: [talk.role, talk.event, talk.year].filter(Boolean).join(" · "),
      })),
    },
    {
      id: "publications",
      title: labels.publications,
      entries: portfolio.publications.map((publication) => ({
        ...publication,
        meta: [publication.venue, publication.year].filter(Boolean).join(" · "),
      })),
    },
    { id: "awards", title: labels.awardsCompetitions, entries: portfolio.awards },
  ]

  return {
    name: portfolio.name,
    role: labels.role,
    email: portfolio.email,
    profile: portfolio.about[language],
    profileTitle: labels.profile,
    skills: portfolio.skills,
    skillsTitle: labels.skills,
    sections: sections.filter(({ entries }) => entries.length > 0),
  }
}
