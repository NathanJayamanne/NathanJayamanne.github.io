# Nathan Jayamanne — Portfolio

A personal software engineering portfolio built with React, TypeScript, Vite and Tailwind CSS. The site presents my university projects, industry experience, skills and education.

## Local development

Install Node.js 22 or later, then run these commands inside the project:

```bash
npm ci
npm run dev
```

Vite displays the local address in the terminal.

## Testing and build

```bash
npm test
npm run build
npm run preview
```

The tests cover project-category filtering. The build checks TypeScript and generates static files for GitHub Pages.

## Source structure

| Path | Purpose |
| --- | --- |
| `src/main.tsx` | Starts React and mounts the application |
| `src/App.tsx` | Brings the main sections together |
| `src/components/` | Navigation, hero, projects, experience, about, contact and footer |
| `src/components/ProjectCard.tsx` | Shared display component for each project |
| `src/data/` | Project information, skills and profile links |
| `src/utils/projectFilters.ts` | Filters projects without depending on React |
| `src/style.css` | Website appearance and responsive layouts |
| `public/images/` | Profile picture and original EcoQuest team prototype images |
| `tests/` | Automated checks for category filtering |
| `.github/workflows/deploy.yml` | GitHub Pages build and deployment |

Project information is kept separate from the display components, so new projects can be added by editing the data file rather than copying the card markup. The UI uses ordinary React props and local state; category filtering is a standalone function with a standard loop.

## Deployment

Push the project to the main branch of NathanJayamanne.github.io. In repository settings, open Pages and select GitHub Actions as the publishing source. The supplied workflow builds and publishes the site. If necessary, run it manually from the Actions tab.

## Content

The diagrams for software projects describe their architecture and are not application screenshots. EcoQuest images are examples of our original team Figma prototype. The industry experience descriptions are high-level summaries; no confidential company materials or source code are included. A public-safe, corrected resume can be added later.

## Industry case studies

The following high-level write-ups complement the university project repositories:

- [AI-powered customer support platform](docs/industry/ai-customer-support.md)
- [GPU-accelerated radio astronomy imaging](docs/industry/radio-astronomy.md)

The case studies are based on placement presentations. They do not contain proprietary source code, internal screenshots, raw research data, customer information or unsupported performance metrics. The same summaries are available in the website's Industry experience section.
