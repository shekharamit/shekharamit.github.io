# Amit Shekhar — profile site

A fast, static personal site built with [Astro](https://astro.build). **All the words live in
`/content`**; the design lives in `/src`. To update the site you edit a YAML or Markdown file
and push.

## Run it locally

Requires Node 22.23+ (`node -v`).

```bash
npm install
npm run dev        # → http://localhost:4321, reloads when you save a content file
npm run build      # → static site in ./dist
npm run preview    # serve ./dist to check the production build
```

Open the folder in VS Code and accept the recommended extensions (Astro, YAML).

## Where to edit what

| To change…                               | Edit                          |
|------------------------------------------|-------------------------------|
| Name, headline, rotating phrases, impact numbers, email, links | `content/profile.yaml` |
| Career timeline                          | `content/experience.yaml` |
| "Selected work" case studies             | `content/work/*.md` (one file each; `order:` sets position) |
| The interactive pipeline diagram         | `content/pipeline.yaml`       |
| Toolbox chips and filter groups          | `content/skills.yaml`         |
| Education                                | `content/education.yaml`      |
| Colors and fonts                         | top of `src/styles/global.css` |
| Section order                            | `src/pages/index.astro`       |

In the YAML files, wrap text in `**double asterisks**` to bold it. To add a case study,
copy one of the files in `content/work/` and change the frontmatter.

### Before you publish — open items

Search the repo for `TODO` and `GUESS`:

- **Capital One entry** in `content/experience.yaml` is filled in but kept general (Auto,
  AI products, 2024 – Present). Check Capital One's external-communications policy
  before adding internal systems or numbers. Start month and location are still blank.
- **LinkedIn / GitHub URLs** in `content/profile.yaml`.
- **PNC dates and title**: the resume doesn't date the PNC engagement, so Apr 2021 – Mar 2023
  and "ML Engineering Lead" are guesses.
- **TIAA end date** set to 2024, the year you joined Capital One. Add the month.
- **Headline and intro** were rewritten from the resume summary to lead with outcomes.
- **Case-study outcomes**: the TIAA one has no hard number yet. Add one if you can share it.
- Phone number is deliberately left off the public site.

## Features

- Rotating "I build …" line, count-up impact numbers, scroll-reveal sections
- Interactive pipeline diagram: auto-cycles, click any stage for detail
- Career timeline whose rail fills as you scroll; expandable role details
- Filterable toolbox
- `⌘K` / `Ctrl+K` command menu (jump to sections, copy email, toggle theme, print)
- Light/dark theme (follows the OS, with a manual toggle)
- **Print stylesheet**: printing the page produces a clean one-file résumé
- Respects `prefers-reduced-motion`; works without JavaScript

## Deploy

### Option A — GitHub Pages (free, workflow included)

1. Create a repo on GitHub and push this folder to `main`:
   ```bash
   git init && git add . && git commit -m "Initial site"
   git branch -M main
   git remote add origin https://github.com/<you>/<repo>.git
   git push -u origin main
   ```
2. On GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. In `astro.config.mjs` set `site` to your Pages URL. If the repo is **not** named
   `<you>.github.io`, also uncomment `base: '/<repo>'`.
4. Every push to `main` now rebuilds and publishes (see the **Actions** tab).

Tip: name the repo `<you>.github.io` to get the clean root URL with no `base` needed.

### Option B — Vercel or Netlify (also free)

Import the GitHub repo in Vercel/Netlify. They detect Astro automatically
(build `npm run build`, output `dist`). Leave `base` unset. Every push deploys, and pull
requests get preview URLs.

### Custom domain

Either host lets you attach a domain such as `amitshekhar.dev`. Point the DNS as their docs
describe and update `site` in `astro.config.mjs`.
