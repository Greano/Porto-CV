import type { Language } from "@/lib/translations"

export type ProjectKind = "game" | "audio"

export type GalleryImage = { src: string; alt?: string; caption?: string }
export type AudioTrack = { title?: string; src: string; waveform?: number[] }

export type Project = {
  kind: ProjectKind
  category: string
  title: string
  summary: string
  role?: string
  context?: string
  tags?: string[]
  url?: string
  gallery?: GalleryImage[]
  audio?: string
  audioTracks?: Partial<Record<"sfx" | "bgm", AudioTrack[]>>
}

type ProfileEntry = { title: string; description?: string; url?: string }
type Publication = ProfileEntry & { venue?: string; year?: number }
type Talk = ProfileEntry & { event?: string; year?: number; role?: string; example?: boolean; gallery?: GalleryImage[] }

type LocalizedText = Record<Language, string>
export type Certification = { title: string; issuer: string; issuedOn: string; expiresOn?: string; certificate?: string }
export type AcademicRole = {
  title: LocalizedText
  semester: "odd" | "even"
  academicYear: string
  certificate?: string
}

type Portfolio = {
  name: string
  email: string
  github: string
  itch: string
  heroBio: string
  featuredImage: string
  featuredImageAlt: string
  featuredImageCaption: string
  about: LocalizedText
  skills: string[]
  education: ProfileEntry[]
  certifications: Certification[]
  academicExperience: { institution: string; unit: LocalizedText; roles: AcademicRole[] }[]
  awards: ProfileEntry[]
  activities: ProfileEntry[]
  publications: Publication[]
  talks: Talk[]
  projects: Project[]
  examples: Project[]
}

export const portfolio: Portfolio = {
  "name": "Dipo Muhammad Pratomo",
  "email": "dipopratomo61@gmail.com",
  "github": "https://github.com",
  "itch": "https://itch.io",
  "heroBio": "I’m an Applied Multimedia graduate focused on gameplay systems and interactive audio.",
  "featuredImage": "assets/cinematic-hero.webp",
  "featuredImageAlt": "An explorer stands in a flooded concrete hall beneath a circular opening overlooking a waterfall canyon.",
  "featuredImageCaption": "AI-generated environment concept · portfolio demo",
  "about": {
    "en": "I’m an Applied Multimedia graduate interested in gameplay programming, sound design, and how audio responds to player actions.",
    "id": "Saya lulusan Multimedia Terapan yang tertarik pada pemrograman gameplay, desain suara, dan bagaimana audio merespons tindakan pemain."
  },
  "projects": [
    {
      "kind": "game",
      "category": "Game Programming",
      "title": "[Game project 01]",
      "summary": "[One sentence describing the game and its core mechanics.]",
      "role": "[Gameplay programmer / Composer]",
      "context": "[Competition / university / personal] · [Year]",
      "tags": [
        "Unity",
        "C#"
      ],
      "url": ""
    },
    {
      "kind": "game",
      "category": "Game Programming",
      "title": "[Game project 02]",
      "summary": "[Describe technical challenges, contributions, and results.]",
      "role": "[Your role]",
      "context": "[Context] · [Year]",
      "tags": [
        "Unity",
        "Programming"
      ],
      "url": ""
    },
    {
      "kind": "game",
      "category": "Game Programming",
      "title": "[Game project 03]",
      "summary": "[Describe the project.]",
      "role": "[Your role]",
      "context": "[Context] · [Year]",
      "tags": [
        "Gameplay"
      ],
      "url": ""
    },
    {
      "kind": "game",
      "category": "Game Programming",
      "title": "[Game project 04]",
      "summary": "[Describe the project.]",
      "role": "[Your role]",
      "context": "[Context] · [Year]",
      "tags": [
        "Game systems"
      ],
      "url": ""
    },
    {
      "kind": "audio",
      "category": "Audio Design",
      "title": "[Audio work 01]",
      "summary": "[Describe composition, sound design, and where the audio was used.]",
      "role": "[Composer / Sound designer]",
      "context": "[Project / Year]",
      "tags": [
        "Music",
        "Sound"
      ],
      "url": ""
    },
    {
      "kind": "audio",
      "category": "Audio Design",
      "title": "[Audio work 02]",
      "summary": "[Describe the work and technical implementation.]",
      "role": "[Your role]",
      "context": "[Project / Year]",
      "tags": [
        "Audio"
      ],
      "url": ""
    }
  ],
  "examples": [
    {
      "kind": "game",
      "category": "Gameplay programming",
      "title": "Traversal prototype",
      "summary": "An example case study for a third-person prototype where the player moves through a flooded concrete hall.",
      "role": "Player movement, interaction prompts, and camera behavior.",
      "context": "Illustrative project entry for the design preview.",
      "gallery": [
        {
          "src": "assets/traversal-concept.jpg",
          "alt": "An over-the-shoulder view of the explorer approaching a narrow concrete bridge.",
          "caption": "Traversal concept. A closer camera shows how the player might cross the narrow walkway."
        },
        {
          "src": "assets/showcase-concept.jpg",
          "alt": "A small figure approaches a circular opening across a flooded hall.",
          "caption": "Environment concept. A wide view shows the player’s starting point and the landmark ahead."
        }
      ],
      "tags": [
        "Player movement",
        "Interaction systems"
      ]
    },
    {
      "kind": "audio",
      "category": "Audio design",
      "title": "Submerged hall",
      "summary": "Demo audio for a flooded concrete hall, with a metallic gate latch and a low ambient drone.",
      "audioTracks": {
        "sfx": [
          {
            "title": "Gate latch",
            "src": "assets/gate-latch-demo.wav"
          }
        ],
        "bgm": [
          {
            "title": "Flooded hall ambience",
            "src": "assets/submerged-hall-demo.wav",
            "waveform": [
              4, 10, 17, 23, 30, 37, 44, 50, 58, 60, 73, 73, 83, 91, 97, 94,
              92, 94, 92, 92, 94, 91, 91, 90, 96, 90, 95, 90, 100, 97, 100, 95,
              98, 97, 95, 89, 93, 91, 97, 88, 92, 90, 91, 86, 92, 91, 93, 97,
              92, 96, 96, 95, 93, 97, 95, 98, 95, 99, 93, 98, 96, 100, 96, 95,
              92, 91, 88, 95, 93, 92, 87, 83, 80, 75, 65, 65, 56, 53, 46, 45,
              39, 35, 28, 24, 18, 14, 8, 4
            ]
          }
        ]
      },
      "tags": [
        "Ambient sound",
        "Interactive audio"
      ]
    }
  ],
  "skills": [
    "Unity",
    "C#",
    "Game systems",
    "Audio design",
    "FMOD",
    "Game Audio Composer",
    "Game SFX Composer",
    "Git"
  ],
  "education": [
    {
      "title": "Digital Creative Multimedia (D4)"
    }
  ],
  "certifications": [
    {
      "title": "Unity Certified Associate: Programmer",
      "issuer": "Unity Technologies",
      "issuedOn": "2026-01-17",
      "expiresOn": "2029-01-17"
    }
  ],
  "academicExperience": [
    {
      "institution": "Telkom University",
      "unit": {
        "en": "School of Applied Science Laboratory",
        "id": "Laboratorium Fakultas Ilmu Terapan"
      },
      "roles": [
        {
          "title": {
            "en": "Operating Systems Lab Assistant Coordinator",
            "id": "Koordinator Asisten Praktikum Sistem Operasi"
          },
          "semester": "even",
          "academicYear": "2023/2024"
        },
        {
          "title": {
            "en": "Computer Systems Lab Assistant",
            "id": "Asisten Praktikum Sistem Komputer"
          },
          "semester": "odd",
          "academicYear": "2023/2024"
        }
      ]
    }
  ],
  "awards": [],
  "activities": [],
  "publications": [],
  "talks": [
    {
      title: "ECH Tour",
      role: "Speaker",
      description: "Featured as a game programmer from Hoop Studio.",
      gallery: [
        {
          src: "assets/Talks/ECH Tour.webp",
          alt: "ECH Tour poster featuring Dipo Muhammad P. as a speaker and game programmer from Hoop Studio.",
        },
      ],
    },
    {
      title: "Golden Learning Group",
      role: "Special guest",
      description: "Featured as CTO of Hoop Studio.",
      gallery: [
        {
          src: "assets/Talks/GLG.jpg",
          alt: "Golden Learning Group poster featuring Dipo Muhammad Pratomo as a special guest and CTO of Hoop Studio.",
        },
      ],
    },
  ],
}

export const publishedProjects = portfolio.projects.filter(({ title }) => title.trim() && !title.trim().startsWith("["))

export function assetPath(path: string) {
  if (!path || /^(?:[a-z][a-z\d+.-]*:|\/\/|#|\?)/i.test(path)) return path

  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? ""
  const localPath = "/" + path.replace(/^(?:\.\/|\/)+/, "")

  return basePath && (localPath === basePath || localPath.startsWith(basePath + "/"))
    ? localPath
    : basePath + localPath
}
