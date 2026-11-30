export type ProjectKind = "game" | "audio"

export type GalleryImage = { src: string; alt?: string; caption?: string }
export type AudioTrack = { title?: string; src: string }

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

type Portfolio = {
  name: string
  email: string
  github: string
  itch: string
  heroBio: string
  professionalCv: string
  academicCv: string
  featuredImage: string
  featuredImageAlt: string
  featuredImageCaption: string
  about: string
  skills: string[]
  education: ProfileEntry[]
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
  "professionalCv": "",
  "academicCv": "",
  "featuredImage": "",
  "featuredImageAlt": "",
  "featuredImageCaption": "",
  "about": "I’m an Applied Multimedia graduate interested in gameplay programming, sound design, and how audio responds to player actions.",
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
          "src": "assets/showcase-concept.jpg",
          "alt": "A small figure approaches a circular opening across a flooded hall.",
          "caption": "Environment concept. A wide view shows the player’s starting point and the landmark ahead."
        },
        {
          "src": "assets/traversal-concept.jpg",
          "alt": "An over-the-shoulder view of the explorer approaching a narrow concrete bridge.",
          "caption": "Traversal concept. A closer camera shows how the player might cross the narrow walkway."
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
            "src": "assets/submerged-hall-demo.wav"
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

export function assetPath(path: string) {
  if (!path || /^(?:[a-z][a-z\d+.-]*:|\/\/|#|\?)/i.test(path)) return path

  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? ""
  const localPath = "/" + path.replace(/^(?:\.\/|\/)+/, "")

  return basePath && (localPath === basePath || localPath.startsWith(basePath + "/"))
    ? localPath
    : basePath + localPath
}
