# Portfolio site

Personal portfolio for Patrick Ditzler, built with Astro and published on GitHub Pages at
https://patrickditzler.github.io (repository `patrickditzler/patrickditzler.github.io`).

## Principles

- Simple and low-design, in the style of shadcn/ui: neutral greys, system sans-serif, thin
  borders, soft corners, no accent color. One column, no images unless they are the content.
  This is plain CSS that imitates the look; shadcn, Tailwind and React are not installed.
- Light and dark themes. The site follows the visitor's system setting, and the button in
  the header overrides it and remembers the choice. Any new color must be set for both.
- Highly accessible (owner's requirement). Keep to WCAG 2.2 AA at least:
  - text contrast 4.5:1 or better in both themes;
  - everything works by keyboard, with a visible focus ring and the skip link first;
  - one `h1` per page, headings in order, landmarks (`header`, `nav`, `main`, `footer`);
  - links and buttons at least 24px tall, and never marked by color alone;
  - every image has `alt` text that says what it shows; decorative ones use `alt=""`;
  - the site must still read correctly with JavaScript off.
- Fast. The only JavaScript is the few lines for the theme button in `Base.astro`. Add a framework component (e.g. React) only for
  something truly interactive, and load it with a `client:visible` or `client:idle` directive.
- No new dependencies without asking the owner first.
- Never invent biography, work history, or project details. Ask, or leave a
  `<!-- PLACEHOLDER: ... -->` comment.

## Writing

The owner set these rules for all text on the site:

- Clear, simple language. Short sentences. No jargon without a plain explanation.
- Not verbose and not bragging. State what a thing is and does; let the work impress.
- Every project says why it matters: who it helps and what they can do with it.
- Do not repeat the same idea or phrase across a page or between Home and About.
- It must read like a person's blog, not like generated copy (owner's request, 2026-12-06).
  First person, dry, a little self-deprecating; the owner's own line "too many hobbies and
  not enough time" sets the tone. In practice:
  - Prose over bullets. No bold lead-ins on every item, no three-part lists for rhythm.
  - Name specific things (the candy survey, the blood pressure result) instead of
    summarising in the abstract.
  - Allow an opinion and an honest limit ("sometimes it means less than you'd hope").
  - Uneven sentence lengths, contractions, plain headings such as "What's inside".
  - No em dashes, no slogans, no "not just X but Y".
- Never invent the owner's motives, history or opinions. If a first-person claim is a guess,
  tell the owner so they can confirm or change it.

## Work entries

The portfolio will cover software, data science, art, design and more. One Work page lists
every piece, grouped by kind. The kinds and their order are in `src/site.ts`.

- **Add a piece:** create `src/content/work/<name>.md`. The fields are defined and
  explained in `src/content.config.ts`. The file name becomes the address `/work/<name>/`.
- **Body structure:** the `summary` field says what it is in one line. The body opens with
  a few sentences on why it matters, with no heading, then "What's inside" and "Where to
  start" (or "See it" for art). Use `data-science-playbook.md` as the model.
- **Drafts:** `draft: true` shows the piece in `npm run dev` only. It is left out of the
  published site, and the Work link in the navigation stays hidden while every piece is a
  draft. The draft's text is still readable in the public repository once pushed.
- Do not publish a page for a project whose repository is still private.

`data-science-playbook.md` was published on 2026-12-06. Its counts (27 examples, 10 topics,
25 templates, 6 app pages, 4 reviewers) were taken from the repository that day. Recheck
them if the playbook changes.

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
