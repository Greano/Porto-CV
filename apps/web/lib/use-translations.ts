"use client"

import { useLanguage } from "@/components/language-provider"
import { translations, type Language } from "@/lib/translations"

export function useTranslations() {
  const { language } = useLanguage()

  const t = (key: keyof typeof translations.en) => {
    return translations[language][key] as string
  }

  return { t, language }
}

// Helper for dynamic titles based on language and content
export function useSectionTitles(publicationsCount: number, talksCount: number) {
  const { language } = useLanguage()

  if (language === "id") {
    return {
      workTitle: "Kerja terpilih",
      researchTitle: publicationsCount > 0
        ? (talksCount > 0 ? "Penelitian & talk" : "Publikasi")
        : "Talk",
      aboutTitle: "Tentang & CV",
      awardsTitle: "Penghargaan & kompetisi",
      experienceTitle: "Pengalaman & kegiatan",
      contactTitle: "Hubungi saya",
    }
  }

  return {
    workTitle: "Selected work",
    researchTitle: publicationsCount > 0
      ? (talksCount > 0 ? "Research & talks" : "Publications")
      : "Talks",
    aboutTitle: "About & CV",
    awardsTitle: "Awards & competitions",
    experienceTitle: "Experience & activities",
    contactTitle: "Get in touch",
  }
}