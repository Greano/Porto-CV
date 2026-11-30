# Dipo Muhammad Pratomo · Portfolio

This Next.js portfolio showcases gameplay programming and audio design. Its interface uses the shared shadcn/ui package, the existing Bento grid, Lucide icons, and the GSAP SplitText component.

## Run locally

Use Node.js 24 to match GitHub Actions. From the repository root, run:

```sh
npm ci
npm run dev
```

Open the local address printed by Next.js. Development serves the site at `/`.

## Build and deploy

`npm run build` runs Turborepo and writes the static site to `apps/web/out`. The production build uses `/Porto-CV/` as its base path. To preview that exact output with Python 3, mount the export at the same path:

```sh
porto_preview_dir="$(mktemp -d)"
ln -s "$PWD/apps/web/out" "$porto_preview_dir/Porto-CV"
python3 -m http.server 4173 --bind 127.0.0.1 --directory "$porto_preview_dir"
```

Open `http://127.0.0.1:4173/Porto-CV/`. The export runs on a static file server.

In the GitHub repository, select **Settings → Pages → Build and deployment → Source → GitHub Actions**. The workflow in `.github/workflows/deploy.yml` installs from `package-lock.json`, builds the monorepo, and deploys `apps/web/out` on pushes to `main`. It can also be started from the **Actions** tab on `main`. The default project URL is `https://greano.github.io/Porto-CV/`.

In GitHub Desktop, select the `Porto-CV` repository and the `main` branch. Review the Changes tab, commit the deployment changes to `main`, then select **Push origin**. Check the **Actions** tab on GitHub for the deployment result.

## Update the portfolio

- Edit `apps/web/lib/portfolio.ts` to update your profile, project details, credentials, awards, experience, and links. Bracketed project titles stay hidden. Each category shows its labeled demo until it has a named project.
- The online CV at `/cv/` and its English and Indonesian PDF downloads use the same portfolio data. Each production build regenerates both PDFs.
- Add project images, audio files, or certificates to `apps/web/public/assets/` and reference them as `assets/filename`. Use `gallery` for captioned project images, `audioTracks` for SFX or music samples, and the optional `certificate` field under `certifications` or `academicExperience` roles for certificate links.
- For local WAV and MP3 tracks, set `src` and optionally `title`. The site generates the waveform from the file during the build.
- Replace the generic GitHub and itch.io URLs with your profile links to show them on the site.
- Edit `talks` with the talk title, event, year, role, and a link to the slides or recording when available. Add the poster and any event photos to the talk's `gallery` using `src`, `alt`, and optional `caption` fields. Add papers to `publications` with their title, venue, year, and a public URL or PDF path. The section title follows the entries that are available.
- The original website and editable content workbook are in `legacy/`. Open `legacy/index.html` to view the previous design. The workbook remains outside the Next.js public directory.

## Add UI components

The shadcn configuration in `apps/web/components.json` includes the Aceternity UI, Magic UI, and React Bits registries. Shared components live in `packages/ui`. Components that use browser APIs should run in client components and access those APIs after mount. When adding a component with a public media URL, pass that URL through `assetPath()` so it works at the Pages subpath. Statically imported assets and generated CSS, JavaScript, and fonts use Next.js's build paths.
