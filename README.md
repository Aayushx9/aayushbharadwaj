# Aayush Bharadwaj — AI, Data Science & Engineering

A static, editorial portfolio for AI/ML engineering, data science, software systems, research, and academic work. Its full project index keeps every project visible by default and supports search, category filters, accessible case-study dialogs, and per-project image galleries.

## Design and implementation

- Semantic HTML, CSS, and vanilla JavaScript; no package manager or build step.
- Barlow and Barlow Condensed typography, charcoal surfaces, off-white text, and a restrained red accent, adapted from the visual language of Beyond the Grid.
- Project content and gallery assets are centralized through `js/projects.js`; `js/projects-ui.js` renders the full index, case-study dialogs, and interactive galleries. `js/main.js` manages navigation and page-level interactions.
- The first four projects are fixed as Benchmarking the Evaluation Layer, LogIQ, CSCI 5612 Exoplanet Discovery & Habitability, and Beyond the Grid. Search and filters preserve this source order.
- Internal asset paths are relative and work under the GitHub Pages repository path.
- Google Fonts are requested from Google Fonts. System fallbacks are defined in CSS.

## Project image galleries

Select a project image to open its gallery. Use the previous/next buttons, thumbnail strip, left/right arrow keys, or a horizontal touch swipe. Escape closes the gallery and returns focus to the image that opened it. The gallery includes captions, image position, and a link to open the full-size local asset.

## Run locally

Open `index.html` in a browser, or serve the folder from its root:

```powershell
py -m http.server 8000
```

Then visit `http://localhost:8000/`.

## Project content

The current project source contains 19 entries. Each entry includes a title, context, concise description, category, methods/technologies, contribution boundary, available links, and case-study content. Projects without a verified repository or demo remain in the index with an honest source note. Search covers the whole project record; filters work across the full collection.

When updating a project:

1. Edit `js/projects.js`, not a duplicated card in `index.html`.
2. Verify ownership, role, methods, results, and links against the project repository, report, or supplied resume.
3. Include evaluation context with metrics. Do not combine results from different model variants.
4. Add genuine project screenshots or figures under `assets/images/projects/` and provide descriptive alt text and attribution.
5. If the evidence is missing, omit the numerical claim and note the source limitation in the project's detail record.

### Project image sources

The project image folder contains figures copied from the linked public project repositories, plus the supplied DrawQuery concept illustration. Source notes and captions are stored beside project content in `js/projects.js`. The Beyond the Grid figures credit F1DB (CC BY 4.0); the CSCI 5612 project notes its NASA and PHL sources and the PHL CC BY-NC-SA 3.0 terms. Do not treat a concept illustration as a captured product interface.

## Resume and contact

Resume links point to:

```text
assets/resume/Aayush_Bharadwaj_Resume.pdf
```

The PDF is user-supplied and intentionally not modified by the website project.

## GitHub Pages

`.github/workflows/pages.yml` publishes the repository root on pushes to `main` or a manual workflow run. In repository settings, Pages must use **GitHub Actions** as its source. The deployed site URL is `https://aayushx9.github.io/aayushbharadwaj/`.

The custom `404.html` uses the current repository path for its shared assets and return link. If the repository name or hosting base path changes, update those 404 paths as well.

## Quality checks

Before a future publication, check:

- Every project is present in `js/projects.js` and visible in the default index.
- Search and each filter operate on all project entries.
- Project galleries support previous/next, thumbnail selection, arrow keys, Escape, touch swipes, and full-size original images.
- Dialogs, keyboard focus, mobile navigation, and reduced-motion behavior work.
- Every local media path exists and every image has meaningful alt text.
- External links resolve and clearly represent the correct owner.
- Desktop and mobile layouts have no horizontal overflow.
- There are no console errors, unfinished notes, or unsupported project claims.

No publishing or deployment is performed by local preview instructions.
