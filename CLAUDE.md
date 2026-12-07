# Portfolio site

Personal portfolio for Patrick Ditzler, built with Astro and published on GitHub Pages at
https://patrickditzler.github.io (repository `patrickditzler/patrickditzler.github.io`).

## Principles

- Simple and scaled back. The owner picked https://www.josesilesdata.com as a visual
  reference on 2026-12-07 and asked for something original in that spirit, with higher
  contrast and less going on. Do not copy that site's layout, content or assets. What the
  design here uses:
  - very large headlines with tight letter spacing, some in two tones (`.soft`);
  - small uppercase labels (`.eyebrow`);
  - pill-shaped navigation and buttons (`.nav-pill`, `.button`);
  - numbered rows (`.rows`, `WorkList.astro`) instead of cards;
  - space, not lines, to separate things. The owner found divider lines cluttered
    (2026-12-07). The only line allowed is a hairline between two rows of one list;
  - wide page (64rem) with running text held to a 40rem reading width;
  - two colors only, dark gray and soft white, and no accent color.
  The owner does not want follower counts, newsletter sign-ups, brand logos or anything
  else aimed at building an audience.
  This is plain CSS with system fonts; shadcn, Tailwind and React are not installed.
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
- Write in the owner's voice. They gave this guide on 2026-12-07 after two rewrites still
  sounded off. It was written for their messages; on the site it means:
  - Conversational, thoughtful and direct. Never polished, corporate or like marketing
    copy. Someone who builds things, thinking out loud with people they trust, minus the
    filler and repetition.
  - Lead with the point. Then the reasoning, then the trade-offs. End on a sensible next
    step for the reader.
  - Plain paragraphs. Bullets only for real lists of items or options.
  - Hedge only when actually unsure ("I think", "my read is"). When sure, say it plainly.
    Never stack hedges or put one in every paragraph.
  - Be open about limits and what isn't done ("I haven't hosted it anywhere").
  - Simple over clever. Real numbers and facts, not optimism ("5 to 10 minutes and under
    1 GB", not "quick to set up").
  - Keep it easy for the reader. Don't make them think harder than they need to.
  - Warm, with at most one dry aside per page, never at someone's expense.
  - Everyday words: "go through", "make sure", "figure out", "stuff". No "leverage",
    "delve", "robust", "synergy". No exclamation points, emoji, em dashes, slogans,
    rhetorical questions as hooks, or "not just X but Y".
  - Say each thing once. If a sentence restates the one before it, cut it.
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
- `src/components/WorkList.astro`: the numbered rows of work, used on Home and Work.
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

Resume and work history (page plus PDF), more Work entries (including AI work), Art gallery,
Notes (dated ideas with a status label such as exploring / still believe this / outdated),
Blog. When adding Notes or Blog, use Astro content collections with Markdown files.

Design plan for these, so the site stays one system:

- **Work history:** the numbered-row pattern with the year in place of the number, newest
  first: role, place, and two or three plain sentences each. All of it must come from the
  owner; do not write it from guesses.
- **Blog and Notes:** the same rows with the date in place of the number.
- **Art:** a grid of images, each with a title and `alt` text; images are the content here.
- **Components:** `src/components/WorkList.astro` renders the rows. Generalise it when a
  second kind of list is added; do not make a near copy.
