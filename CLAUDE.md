# Portfolio site

Personal portfolio for Patrick Ditzler, built with Astro and published on GitHub Pages at
https://patrickditzler.github.io (repository `patrickditzler/patrickditzler.github.io`).

## Principles

- Simple and low-design. One column, system fonts, no images unless they are the content.
- Fast. Pages ship no JavaScript by default. Add a framework component (e.g. React) only for
  something truly interactive, and load it with a `client:visible` or `client:idle` directive.
- No new dependencies without asking the owner first.
- Never invent biography, work history, or project details. Ask, or leave a
  `<!-- PLACEHOLDER: ... -->` comment.

## Layout

- `src/site.ts`: site name, description, links, and the navigation list.
- `src/layouts/Base.astro`: the shared page shell (head, header, footer).
- `src/styles/global.css`: the whole design. Colors and fonts are CSS variables at the top;
  light and dark themes are both defined there.
- `src/pages/`: one file per page. `about.astro` becomes `/about/`.
- `public/`: files copied as-is (favicon, later the resume PDF).
- `.github/workflows/deploy.yml`: builds and publishes on every push to `main`.

## Common tasks

- **Add a page:** create `src/pages/<name>.astro` using the `Base` layout, then add it to
  `nav` in `src/site.ts`.
- **Edit text:** change the page file directly.
- **Change the look:** edit the variables in `src/styles/global.css`.

## Commands

- `npm run dev`: local preview at http://localhost:4321
- `npm run build`: build to `dist/`; run this before committing to catch errors

## Planned, not built yet

Resume (page plus PDF), Projects (including AI work), Art gallery, Notes (dated ideas with a
status label such as exploring / still believe this / outdated), Blog. When adding Projects,
Notes or Blog, use Astro content collections with Markdown files.
