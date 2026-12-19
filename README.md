# Prathmesh Kate · Engineering portfolio

A photography-led portfolio featuring three engineering case studies, an introduction, a project index, and contact details.

## Run locally

Use Node.js 22.19+ or a supported newer LTS release.

```sh
npm ci
npm run dev
```

Open the URL printed by Next.js. To inspect the static production site:

```sh
npm run build
npm run preview
```

The static preview runs at http://127.0.0.1:4175 by default.

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Personal introduction, skills and selected projects |
| `/projects/` | Project overview |
| `/projects/enterprise-changeops/` | Governed enterprise change execution |
| `/projects/scamshield-ai/` | Explainable scam-risk analysis and illustrative example |
| `/projects/catalogbridge/` | Catalog reconciliation and documented local benchmarks |
| `/about/` | Experience, education and skills |
| `/contact/` | Gmail, social links, downloadable contact and sharing |

## Architecture

- Next.js App Router pre-renders every route into `out/`. React, TypeScript and Tailwind CSS support shared layouts and accessible interactive components.
- `src/data/profile.ts` and `src/data/projects.ts` contain profile and case-study information. `src/data/photos.ts` records photo metadata and source pages.
- Client components manage theme preferences, contact downloads, the ScamShield example dialog, mobile navigation and the share dialog. The profile link always points to the homepage and excludes query parameters.
- Genuine locally served photography has 640, 1280 and 2400 pixel WebP variants. Hero images load eagerly. Supporting images use responsive sizes and lazy loading.
- A build step creates the static segment aliases expected by the Next.js client router on Windows and packages license notices. It checks for conflicts before writing an alias.
- The portfolio is a static site. Project case studies explain repository-documented implementations, and examples and local benchmarks identify their scope.

## Verify

```sh
npx playwright install chromium firefox webkit
npm run build
npm run typecheck
npm run lint
npm test
```

The tests launch a temporary HTTP server serving the exported build. They exercise all routes, direct loads, project and mobile navigation, metadata, image loading, light/dark modes, dialog focus restoration, Gmail, vCard downloads, sharing and fallbacks in Chromium, Firefox and WebKit. Setting `CAPTURE=1` saves additional desktop and mobile screenshots inside the ignored output folder.

## Deployment

Run `npm ci` and `npm run build` with Next.js. Serve the generated `out/` directory from the root of a static site. Keep its route directories and segment data files intact and support directory index files. No API keys or environment variables are required.

## Sources and credits

Selected project descriptions are based on the public documentation for [Enterprise ChangeOps](https://github.com/Prathmeshkate09/Enterprise_ChangeOps), [ScamShield AI](https://github.com/Prathmeshkate09/ScamShield-AI), and [CatalogBridge](https://github.com/Prathmeshkate09/CatalogBridge). The CatalogBridge figures are documented local experiment results. Experience and education are based on the [public GitHub profile](https://github.com/Prathmeshkate09/Prathmeshkate09).

Photography is sourced from Pexels under its [license](https://www.pexels.com/license/). Photographer credits and original photo links appear on the corresponding images.

| Photo | Photographer | Source |
| --- | --- | --- |
| Home | Francesco Ungaro | [Mountain landscape at dusk](https://www.pexels.com/photo/dramatic-mountain-landscape-at-dusk-29991349/) |
| Projects | Sergio Zhukov | [Sunset over snowy peaks](https://www.pexels.com/photo/scenic-sunset-over-snowy-mountain-peaks-28515565/) |
| Enterprise ChangeOps | Cătălin Todosia | [Snow-covered peaks at sunrise](https://www.pexels.com/photo/snow-covered-mountain-peaks-at-sunrise-29306748/) |
| ScamShield AI | Bianca Vitan | [Snowy mountain landscape with pines](https://www.pexels.com/photo/serene-snowy-mountain-landscape-with-pines-36043291/) |
| CatalogBridge | Oskar Gross | [Alpine landscape with flowing river](https://www.pexels.com/photo/scenic-alpine-landscape-with-flowing-river-38014046/) |
| About | Christian Clado | [Snowcapped peaks at sunset](https://www.pexels.com/photo/snowcapped-peaks-at-sunset-11588722/) |
| Contact | Александр Максин | [Snow-covered mountains during sunset](https://www.pexels.com/photo/scenic-view-of-snow-covered-mountains-during-sunset-9048280/) |

Newsreader and Manrope are locally bundled fonts. The shadcn/ui Button was adapted to the design. Skill icons come from Devicon, action icons from Lucide. Relevant asset licenses are in `public/licenses/` and runtime dependency notices are generated into `out/licenses/dependencies.txt`.

