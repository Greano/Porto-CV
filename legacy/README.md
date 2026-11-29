# Portfolio website v2

1. Open `index.html` in your browser to preview.
2. Edit `content.js` for your name, bio, projects, and links. Project slots with bracketed titles stay hidden. The labeled design example for each category is replaced once that category has a named project.
3. Edit the achievements, startup, committee, and speaker placeholders directly in `index.html`.
4. Put your screenshots, audio, and PDFs in `assets/` and set their paths in `content.js`. Use `featuredImage`, `featuredImageAlt`, and `featuredImageCaption` for the hero, and `gallery` or `audioTracks` for project media. Set `professionalCv` and `academicCv` to activate the respective download links.
5. To publish, upload `index.html`, `content.js`, `app.js`, `styles.css`, and the `assets` directory to your GitHub repository. In repository Settings > Pages, select Deploy from a branch > main > /(root). Check which contact details you want to make public.
6. Verify all claims, especially award levels and event names, before publishing.

The preview includes concept art and an ambient audio sample. The site works without a build system and bundles Motion locally.

### Project galleries

Add `gallery` to a project in `content.js`. Put the images in `assets/` and order them as you want visitors to see them. Two or more images get carousel controls.

Game galleries sit beside the project description on desktop and below it on smaller screens. Game carousels advance every five seconds while visible, and the on-image arrows move between images manually. Visitors who prefer reduced motion can browse with the arrows or swipe.

```js
gallery: [
  { src: 'assets/game-overview.jpg', alt: 'Describe what is visible' },
  { src: 'assets/game-mechanic.jpg', alt: 'Describe the mechanic shown' }
]
```

### Project audio

Add `audioTracks` to a project in `content.js` to show tracks in SFX and BGM panels. Add as many tracks as needed per category. Only categories with tracks appear.

```js
audioTracks: {
  sfx: [{ title: 'Gate latch', src: 'assets/gate-latch.wav' }],
  bgm: [{ title: 'Level ambience', src: 'assets/level-ambience.mp3' }]
}
```

### Preview artwork

`assets/showcase-concept.jpg` was made with the built-in ImageGen tool.

> Create one landscape 3:2 stylized concept-art image for the hero of an elegant gameplay programming and audio design portfolio. A solitary fictional explorer in a dark coat stands very small near the lower center, facing a monumental concrete circular aperture in a cavernous brutalist hall. A pale electric-blue light pours through the opening, reflects on a dark wet floor and catches light haze. Strong architectural framing, believable restrained video-game environment rendering, fine film grain, slight atmospheric depth. Black, steel blue and icy white palette only, mostly dark margins, eye drawn to the center, no lettering, no watermark, no HUD, no recognizable game franchise.

`assets/traversal-concept.jpg` was made with the built-in ImageGen tool using the hero artwork as a reference.

> Landscape 3:2 video-game concept illustration for a gameplay portfolio demo. An original fictional explorer wearing a near-black long coat, seen in third-person from over the shoulder, is on the lower left, stepping onto a narrow rain-slick concrete footbridge inside a monumental flooded brutalist hall. A tall circular opening is further away and partially obscured on the right; a short stairway and pale blue light indicate the traversable route. Camera at human height behind the explorer, distinct tighter perspective, architectural forms easy to read. Restrained dark steel blue, black and ice white, believable damp concrete, soft atmospheric lighting, subtle film grain. No logo, no text, no HUD, no recognizable game franchise.
