# Portfolio rebuild conventions

- Keep the site static and GitHub Pages-compatible. Prefer the existing dependency-free HTML/CSS/vanilla-JavaScript architecture unless a later user instruction explicitly changes it.
- `js/projects.js` is the single source of project content. Render every verified project in the default project index; do not add arbitrary tier limits, hidden archives, or “show more” cutoffs.
- The current project collection has 19 entries. Re-check the inventory before changing it. Numerical Methods, Computational Physics, and PDEs are academic foundations in the toolkit, not standalone project cards unless supporting work is supplied.
- Preserve each project's context and ownership. Clearly distinguish individual, team, coursework, thesis, and research work. Do not claim collaborator-maintained repositories as Aayush's independent work.
- Use only verified links, technologies, dates, affiliations, results, and contributions. Keep evaluation context with metrics. Omit disputed numerical claims until they can be reconciled.
- Keep homepage asset paths `./`-relative so the site works at `/aayushbharadwaj/`; custom 404 paths must resolve from that repository base even on nested invalid URLs. The resume target is `assets/resume/Aayush_Bharadwaj_Resume.pdf`; do not modify the supplied PDF.
- Use authentic project media from the corresponding public repository with descriptive alt text and attribution. Label conceptual artwork as illustration; never present it as a product screenshot.
- Do not remove project source material. Do not add projects explicitly excluded by the user or attribute a collaborator's project to Aayush.
- The Pages workflow publishes the repository root. Do not deploy, push, or change repository settings unless explicitly authorized.
- Before handoff, check JavaScript syntax and project-data invariants, internal asset paths, external links, unfinished markers, the complete project count, and the resume PDF hash. Inspect desktop and mobile rendering in a real browser when available; report clearly if browser tools are unavailable.
