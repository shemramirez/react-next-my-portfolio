# Shem Ramirez · Developer portfolio

An English and Japanese portfolio about building mobile software in Japan and the Philippines. Explore seven projects, from iOS trading apps to Android point-of-sale software, through a pixel-art interface built with Next.js.

[View the résumé (PDF)](my-portfolio/public/ShemRamirez_Resume.pdf) · [Run locally](#run-locally) · [Update content](#update-content)

![English desktop homepage with a mountain railway, an introduction to Shem Ramirez and three illustrated project covers](docs/images/home.png)

## Explore the site

- **Home** introduces Shem, highlights three projects and groups technical skills by area. The landscape switches between a mountain railway in Japan and a coastal scene in the Philippines.
- **About** covers work experience, contact details and interests outside work. The English résumé is available from either language.
- **Projects** filters the catalog by professional or in-house work. Each detail page has its own URL, with tools, dates, descriptions and supporting links where available.
- **Language and appearance** are independent. Select **JP** or **EN** to keep the current page in the other language. The sun and moon control changes the palette, including the sky, mountains and water.

<details>
<summary>See the Japanese homepage on mobile in night mode</summary>

<p align="center">
  <img src="docs/images/mobile-ja.png" width="320" alt="Japanese homepage in night mode with a moonlit train and bottom navigation">
</p>

On narrow screens, Home, About and Projects move into a fixed bottom navigation bar. The language and theme controls remain in the header.

</details>

## Run locally

Use **Node.js 24** and npm. The application and its lockfile live in the [my-portfolio](my-portfolio/) directory. No database, API key or environment file is required to start the site.

```bash
git clone https://github.com/shemramirez/react-next-my-portfolio.git
cd react-next-my-portfolio/my-portfolio
npm ci
npm run dev
```

Open [the English homepage](http://localhost:3000/) or [the Japanese homepage](http://localhost:3000/ja). If port 3000 is occupied, use the address printed by Next.js. Stop the server with Ctrl+C.

### Commands

Run all commands from `my-portfolio/`.

| Command | Purpose |
| --- | --- |
| `npm ci` | Install the dependency versions recorded in the lockfile on a fresh checkout. |
| `npm run dev` | Start the Next.js development server with Webpack and live updates. |
| `npm run lint` | Check the codebase with ESLint. |
| `npx --no-install tsc --noEmit` | Run strict TypeScript checks without generating JavaScript. |
| `npm run build` | Generate the deployable static site in `out/`. |

The package also defines `npm start`, which runs `next start`. This project uses a static export. Serve the files in `out/` with a static host that supports extensionless HTML routes.

## How it works

| Layer | Implementation |
| --- | --- |
| Routing | Next.js 16 App Router with React 19 and TypeScript 5 |
| Rendering | Static HTML generated at build time for both languages |
| Styling | Tailwind CSS 4, shared CSS variables and component-level CSS Modules |
| Illustration | Inline SVG artwork and CSS keyframes for the landscape and horizon |
| Content | Typed data functions and English and Japanese JSON dictionaries |
| Hosting | Cloudflare Workers static assets configured through Wrangler |

### Repository layout

```text
README.md                       GitHub overview
docs/images/                    Screenshots used in this guide
my-portfolio/
├── public/                     Résumé and local project images
├── src/
│   ├── app/
│   │   ├── layout.tsx          Shared header, main content and footer
│   │   ├── HomeContent.tsx     Homepage shared by both languages
│   │   ├── about/              Bio, experience and contact section
│   │   ├── projects/           Project list, filters and [id] detail route
│   │   └── ja/                 Japanese route entry points
│   ├── components/             Navigation, artwork, skills and project media
│   ├── data/                   Contact, experience, skills and project records
│   └── locales/                English and Japanese copy and URL helpers
├── next.config.ts              Static export configuration
├── package.json                Scripts and dependency ranges
├── package-lock.json           Resolved dependency versions
├── tsconfig.json               Strict checks and the @/ alias for src/
└── wrangler.jsonc              Worker name and static asset directory
```

### Routing and localization

| Page | English | Japanese |
| --- | --- | --- |
| Home | `/` | `/ja` |
| About | `/about` | `/ja/about` |
| Projects | `/projects` | `/ja/projects` |
| Project detail | `/projects/[id]` | `/ja/projects/[id]` |

The route files select a locale and pass it to shared components. [The locale module](my-portfolio/src/locales/index.ts) defines the supported languages and builds internal URLs. The English dictionary supplies the expected shape for the Japanese dictionary.

For example, [the project detail component](my-portfolio/src/app/projects/%5Bid%5D/ProjectDetail.tsx) looks up a project by ID and uses its translated name and description for page metadata. Both route trees use the same list of IDs for static generation. Seven entries produce fourteen detail pages.

### Interaction and accessibility

- [Project filters](my-portfolio/src/app/projects/ProjectNavigation.tsx) use native radio inputs. [CSS selectors](my-portfolio/src/app/projects/projects.module.css) hide cards outside the selected category. The full list is visible by default.
- A detail page links back to its card using a fragment such as `/projects#nfc-bus`. The matching card receives a visual highlight.
- [The shared header](my-portfolio/src/components/SiteHeader.tsx) includes a skip link, current-page indicators and accessible names for the language and night-mode controls.
- [The landscape styles](my-portfolio/src/components/Landscape.module.css) enable movement when the visitor has no reduced-motion preference. The animated scene also provides a pause control.

## Update content

Paths in this table link directly to the files used by the application.

| To change | Edit |
| --- | --- |
| Headings, introductions, project descriptions and labels | [English copy](my-portfolio/src/locales/en.json) and [Japanese copy](my-portfolio/src/locales/ja.json) |
| Project order, categories, tools and external links | [projects.ts](my-portfolio/src/data/projects.ts) |
| Employment history | [experience.ts](my-portfolio/src/data/experience.ts) and the relevant dictionary entries |
| Skill groups and technologies | [skills.ts](my-portfolio/src/data/skills.ts) |
| Contact details | [contact.ts](my-portfolio/src/data/contact.ts) |
| Downloadable résumé | [ShemRamirez_Resume.pdf](my-portfolio/public/ShemRamirez_Resume.pdf) |
| Homepage project illustrations | [ProjectCover.tsx](my-portfolio/src/components/ProjectCover.tsx) |
| Color palette, focus styles and shared transitions | [globals.css](my-portfolio/src/app/globals.css) |

### Add a project

1. Choose a unique, URL-friendly ID. Keep published IDs stable because they also appear in detail URLs and return links.
2. Add matching entries under `projects.items` in both dictionaries. Follow a project with similar content and provide accurate descriptions in each language.
3. Add the record to `getProjects(locale)` in [projects.ts](my-portfolio/src/data/projects.ts). Set its category to `professional` or `inHouse` and list the tools used. Include only verified links, icons and screenshots.
4. Check the order. [HomeContent.tsx](my-portfolio/src/app/HomeContent.tsx) displays the first three entries. If the new project is featured, add its artwork to the cover map in [ProjectCover.tsx](my-portfolio/src/components/ProjectCover.tsx).
5. Rebuild and open both detail routes directly. Check the language switch, category filter, image fallback and link back to the catalog.
6. Update the screenshots above if the visible catalog changes.

## Validation

```bash
npm run lint
npx --no-install tsc --noEmit
npm run build
```
