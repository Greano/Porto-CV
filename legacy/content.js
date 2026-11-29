// Edit the fields below to customize your website. Keep text inside quotation marks.
window.PORTFOLIO_DATA = {
  name: 'Dipo Muhammad Pratomo',
  email: 'dipopratomo61@gmail.com',
  github: 'https://github.com',
  itch: 'https://itch.io',
  heroBio: 'I’m an Applied Multimedia graduate focused on gameplay systems and interactive audio.',
  professionalCv: '',
  academicCv: '',
  featuredImage: '',
  featuredImageAlt: '',
  featuredImageCaption: '',
  about: 'I’m an Applied Multimedia graduate interested in gameplay programming, sound design, and how audio responds to player actions.',
  projects: [
    {kind:'game',category:'Game Programming',title:'[Game project 01]',summary:'[One sentence describing the game and its core mechanics.]',role:'[Gameplay programmer / Composer]',context:'[Competition / university / personal] · [Year]',tags:['Unity','C#'],url:''},
    {kind:'game',category:'Game Programming',title:'[Game project 02]',summary:'[Describe technical challenges, contributions, and results.]',role:'[Your role]',context:'[Context] · [Year]',tags:['Unity','Programming'],url:''},
    {kind:'game',category:'Game Programming',title:'[Game project 03]',summary:'[Describe the project.]',role:'[Your role]',context:'[Context] · [Year]',tags:['Gameplay'],url:''},
    {kind:'game',category:'Game Programming',title:'[Game project 04]',summary:'[Describe the project.]',role:'[Your role]',context:'[Context] · [Year]',tags:['Game systems'],url:''},
    {kind:'audio',category:'Audio Design',title:'[Audio work 01]',summary:'[Describe composition, sound design, and where the audio was used.]',role:'[Composer / Sound designer]',context:'[Project / Year]',tags:['Music','Sound'],url:''},
    {kind:'audio',category:'Audio Design',title:'[Audio work 02]',summary:'[Describe the work and technical implementation.]',role:'[Your role]',context:'[Project / Year]',tags:['Audio'],url:''}
  ],
  examples: [
    {
      kind: 'game',
      category: 'Gameplay programming',
      title: 'Traversal prototype',
      summary: 'An example case study for a third-person prototype where the player moves through a flooded concrete hall.',
      role: 'Player movement, interaction prompts, and camera behavior.',
      context: 'Illustrative project entry for the design preview.',
      gallery: [
        {
          src: 'assets/showcase-concept.jpg',
          alt: 'A small figure approaches a circular opening across a flooded hall.',
          caption: 'Environment concept. A wide view shows the player’s starting point and the landmark ahead.'
        },
        {
          src: 'assets/traversal-concept.jpg',
          alt: 'An over-the-shoulder view of the explorer approaching a narrow concrete bridge.',
          caption: 'Traversal concept. A closer camera shows how the player might cross the narrow walkway.'
        }
      ],
      tags: ['Player movement', 'Interaction systems']
    },
    {
      kind: 'audio',
      category: 'Audio design',
      title: 'Submerged hall',
      summary: 'Demo audio for a flooded concrete hall, with a metallic gate latch and a low ambient drone.',
      audioTracks: {
        sfx: [{ title: 'Gate latch', src: 'assets/gate-latch-demo.wav' }],
        bgm: [{ title: 'Flooded hall ambience', src: 'assets/submerged-hall-demo.wav' }]
      },
      tags: ['Ambient sound', 'Interactive audio']
    }
  ]
};
