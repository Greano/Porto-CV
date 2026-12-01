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
export type WorkExperience = {
  title: LocalizedText
  organization: string
  startMonth: string
  endMonth?: string
  description: LocalizedText
  certificate?: string
}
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
  featuredImageLayout?: "portrait"
  featuredImageAlt: string
  featuredImageCaption: string
  about: LocalizedText
  skills: string[]
  education: ProfileEntry[]
  certifications: Certification[]
  workExperience: WorkExperience[]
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
  "featuredImage": "assets/hero-portrait.webp",
  "featuredImageLayout": "portrait",
  "featuredImageAlt": "Portrait of Dipo Muhammad Pratomo",
  "featuredImageCaption": "",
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
      "summary": "Third-person movement and camera framing through a flooded concrete hall.",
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
      "summary": "A music cue and a metallic gate latch sound presented as separate tracks.",
      "audioTracks": {
        "sfx": [
          {
            "title": "Gate latch",
            "src": "assets/gate-latch-demo.wav"
          }
        ],
        "bgm": [
          {
            "title": "Boss Sunda",
            "src": "assets/Boss Sunda.mp3"
          }
        ]
      },
      "tags": [
        "Ambient sound",
        "Interactive audio"
      ]
    },
    {
      "kind": "game",
      "category": "Gameplay programming",
      "title": "Interaction prompts",
      "summary": "Chooses which prompt to show when several objects are within reach.",
      "role": "Interaction targeting and input prompts.",
      "context": "Illustrative gameplay demo.",
      "tags": ["Input", "Interaction systems"]
    },
    {
      "kind": "game",
      "category": "Gameplay programming",
      "title": "Follow-camera test",
      "summary": "Keeps the player in view on narrow paths and around obstacles.",
      "role": "Camera framing and obstruction handling.",
      "context": "Illustrative gameplay demo.",
      "tags": ["Third-person camera", "Traversal"]
    },
    {
      "kind": "game",
      "category": "Gameplay programming",
      "title": "Checkpoint flow",
      "summary": "Restores the last reached checkpoint after a failed traversal attempt.",
      "role": "Checkpoint activation and respawn state.",
      "context": "Illustrative gameplay demo.",
      "tags": ["Checkpoints", "Game state"]
    },
    {
      "kind": "game",
      "category": "Gameplay programming",
      "title": "Puzzle state prototype",
      "summary": "Two switches unlock a door when activated in the right order.",
      "role": "Switch interactions, puzzle logic, and reset behavior.",
      "context": "Illustrative gameplay demo.",
      "tags": ["Puzzle systems", "State machine"]
    },
    {
      "kind": "audio",
      "category": "Audio design",
      "title": "Main theme preview",
      "summary": "Main menu music preview for Mission Mancala.",
      "context": "Illustrative audio demo using an existing music sample.",
      "audioTracks": {
        "bgm": [{ "title": "Mission Mancala Main Theme", "src": "assets/Mission Mancala Main Theme Prototype V2.mp3" }]
      },
      "tags": ["Music", "Main menu"]
    },
    {
      "kind": "audio",
      "category": "Audio design",
      "title": "Gate interaction SFX",
      "summary": "Short metallic latch cue for opening a gate.",
      "context": "Illustrative audio demo using an existing SFX sample.",
      "audioTracks": {
        "sfx": [{ "title": "Gate latch", "src": "assets/gate-latch-demo.wav" }]
      },
      "tags": ["SFX", "Interaction feedback"]
    },
    {
      "kind": "audio",
      "category": "Audio design",
      "title": "Room tone study",
      "summary": "Low room tone for a quiet concrete interior.",
      "context": "Illustrative audio demo using an existing ambience sample.",
      "audioTracks": {
        "sfx": [{ "title": "Flooded hall ambience", "src": "assets/submerged-hall-demo.wav" }]
      },
      "tags": ["Ambience", "Environment audio"]
    },
    {
      "kind": "audio",
      "category": "Audio design",
      "title": "Adaptive music study",
      "summary": "Two music cues for comparing an opening menu with an encounter.",
      "context": "Illustrative audio demo using two existing music samples.",
      "audioTracks": {
        "bgm": [
          { "title": "Mission Mancala Main Theme", "src": "assets/Mission Mancala Main Theme Prototype V2.mp3" },
          { "title": "Boss Sunda", "src": "assets/Boss Sunda.mp3" }
        ]
      },
      "tags": ["Music states", "Interactive audio"]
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
      "title": "Digital Creative Multimedia (D4)",
      "description": "Telkom University · 2022–2026"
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
  "workExperience": [
    {
      "title": { "en": "Game Programmer", "id": "Programmer Game" },
      "organization": "Hoop Studio",
      "startMonth": "2024-10",
      "endMonth": "2026-10",
      "description": {
        "en": "Independent game development team.",
        "id": "Tim pengembang game independen."
      }
    },
    {
      "title": { "en": "Mobile Developer Intern", "id": "Magang Mobile Developer" },
      "organization": "CoE STAS-RG, Telkom University",
      "startMonth": "2026-09",
      "description": {
        "en": "Worked as a mobile developer on the KIOSK project.",
        "id": "Berkontribusi sebagai mobile developer pada proyek KIOSK."
      },
      "certificate": "assets/certificates/stas-rg-kiosk-internship.png"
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
export const selectedWork = [
  ...publishedProjects.map((project) => ({ project, example: false })),
  ...portfolio.examples
    .filter(({ kind }) => !publishedProjects.some((project) => project.kind === kind))
    .map((project) => ({ project, example: true })),
]

export function assetPath(path: string) {
  if (!path || /^(?:[a-z][a-z\d+.-]*:|\/\/|#|\?)/i.test(path)) return path

  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? ""
  const localPath = "/" + path.replace(/^(?:\.\/|\/)+/, "")

  return basePath && (localPath === basePath || localPath.startsWith(basePath + "/"))
    ? localPath
    : basePath + localPath
}
