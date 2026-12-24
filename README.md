# Eduardo García-Valdecasas — personal academic website

English: <https://eduardo-garcia-valdecasas.github.io/>

Español: <https://eduardo-garcia-valdecasas.github.io/es/>

A bilingual Quarto website hosted for free on GitHub Pages at https://eduardo-garcia-valdecasas.github.io/ (Spanish at `/es/`). It was offline from 28 November 2026 and was published again on 1 December 2026. The five pages are About, Research, Teaching, Outreach and Talks. The PhD and outreach sections provide protected email links.

## Updating the content

The editable content is in **source/data/content.json**. It contains the bilingual bio, current role, positions, education, publications, courses, supervised projects, outreach videos and research talks. English and Spanish share the same scientific records, while the interface and summaries are translated. A field can be a plain string, used in both languages, or an object with `en` and `es` versions.

When you change the content, also update `updated` (YYYY-MM-DD): the footer of every page shows it as the last-updated date.

Each talk has a `title`, a `date`, an `event` and a `place`, plus optional `event_url`, `slides_url`, `video_url` and `programme_url`. Where an event page is linked, the title follows the event page; talks without links come from the CV. The page says so in a note under the list.

Each research area lists arXiv IDs in `papers`; the Research page shows the first three as titled links, newest first.

The page generator in **scripts/generate-pages.mjs** controls page layout and interface wording. It generates the `.qmd` pages before rendering; edits to generated pages are replaced at the next build. The design is in **source/assets/site.css** and the page shell is in **source/templates/page.html**.

The Research illustration is an original regular hyperbolic tessellation, generated as static SVG by **scripts/ads-tessellation.mjs**.

Use **source/publications.bib** for the downloadable bibliography. Update that file alongside the publication records.

### Adding an HTML problem-solution animation

1. Put the HTML animation or its supporting folder in **source/assets/materials/**. An animation can be an ordinary HTML page with its JavaScript and images alongside it. No server or paid service is required.
2. Add a record to the `materials` array in `source/data/content.json`:

```json
{
  "title": {"en": "Your resource title", "es": "Título del recurso"},
  "description": {"en": "A brief description.", "es": "Una descripción breve."},
  "kind": "animation",
  "url": "assets/materials/your-animation.html"
}
```

`kind` can be `notes`, `exercises`, `animation` or `video`. Use a full YouTube URL for a video. Use `assets/materials/...` for local files: the generator adjusts this path for Spanish pages. The Teaching page lists resources automatically; until resources exist it shows a short notice.

### Adding class slides

The Classical Mechanics slides live in **source/assets/materials/mecanica-clasica/diapositivas/** and are listed under `course_materials` in `source/data/content.json`. To add the slides of a class, copy the latest version of the PDF to `diapositivas/` named after its topic, not its date, as `topic_teoria.pdf` or `topic_problemas.pdf` (for example `dinamica-relativa_teoria.pdf`), and add an entry to `course_materials.slides` with its `date` (used only for ordering and to mark the most recent slides, never shown), `chapter` (the chapter of the notes it belongs to, not the syllabus topic), bilingual `title`, `kind` (`theory` or `problems`), `url` and number of `pages`. When a chapter appears for the first time, add its name under `course_materials.chapters`. The Teaching page groups the slides by chapter of the notes and shows each file size automatically. Each course in `teaching` is a collapsed panel; a course without materials shows its `materials_note`. Earlier teaching and supervision are in a collapsed panel at the end of the page. The lecture notes are the `notes` object under `course_materials`, with `title`, `url`, `pages`, `version` (date of the PDF), `origin`, `disclaimer` and `errata`; add `"preliminary": true` to show a “Preliminary” badge. The PDF is **source/assets/materials/mecanica-clasica/apuntes/mecanica-clasica-apuntes.pdf** (the short edition); to update it, replace the file under the same name and change `pages` and `version`.

### Adding a YouTube recording

Add an entry under `outreach` or `recorded_talks`, following an existing record, with the 11-character video `id`, title, channel, URL, upload date and duration in seconds. Outreach records also contain `summary_en` and `summary_es`. A privacy-enhanced YouTube player loads when a visitor chooses to play. The direct YouTube link is always available.

## Build and preview

Install [Quarto](https://quarto.org/docs/get-started/) and [Node.js](https://nodejs.org/). This project needs no npm packages.

From the repository folder:

```text
npm run build
npm run preview
```

The built site appears in `dist/`. Preview it at `http://127.0.0.1:4321`. `QUARTO_BIN` can point to a portable Quarto installation.

To publish a change, run `npm run build`, copy the contents of `dist/` to the repository root (including `.nojekyll`, `assets/` and `es/`), keep `source/` and `scripts/`, and commit and push to `main`. GitHub Pages then publishes the site from the root of `main`. Nothing requires a paid hosting plan.

## Protected email links

The contact address is encoded in `source/data/content.json`. The browser assembles a `mailto:` link only when a visitor clicks an email link. PhD and outreach links prefill distinct subjects. A readable, obfuscated fallback is available without JavaScript. The current rendered pages and source files do not contain the plain email address.

This deters basic email-harvesting bots. A public contact method cannot prevent all automated collection. No form service, registration, activation email or backend is needed. To change the contact address, update `contact_code` using the same character encoding as the click handler in `source/assets/site.js`.

YouTube is an external service with its own availability and privacy policy. Hosting remains static and free.

## Content sources

Publication links point to INSPIRE, arXiv and the journal. Talks link to verified event programmes, slides or recordings when available. The Teaching page lists Classical Mechanics at ETSIAE (2026/27), the planned HTML solution animations, earlier UAM teaching and the six co-supervised BSc theses. Teaching, positions, education and the talk list were checked against Eduardo’s CV of 24 November 2026. Physics II was removed on 26 November 2026 because the CV lists only Classical Mechanics for 2026/27; add it back in `teaching` if it applies.

The photograph and research content belong to their respective owners. The photograph was provided by Eduardo for this site.
