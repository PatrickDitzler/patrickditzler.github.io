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

The owner supplied these rules as a full editor's brief on 2026-12-07. They replace all
earlier voice notes. The job is to sound like Patrick wrote it himself. This is not
marketing and sells nothing.

### Facts that may be used

Use only these, or what the owner gives you. Ask before putting a new personal fact on a
public page.

Patrick lives in Ohio, works remotely with data, and is a former skater. He and his wife
are starting a woodworking and custom crafts shop in a garage. He builds software and data
projects and makes art on the side. He has too many hobbies. He would rather show a result
than describe himself.

Work history and education may also be used, taken from his LinkedIn profile
(linkedin.com/in/patrickditzler) and his resume, as he asked on 2026-12-07. The About page
holds the short version as a timeline. Keep it short: he asked for "more simple", not the
full resume. Use the plainer numbers that appear on LinkedIn, not the larger claims in older
resume drafts. Never publish his phone number, email address or town. His LinkedIn and
resume disagree on the MBA's concentration, so the site just says "an MBA".

### Voice

- Say the point first. Then the reason. Then the catch, if there is one.
- Short sentences, plain words. Everyday verbs: figure out, go through, make sure, poke at,
  stuff. First person. Contractions are fine.
- Say what a thing is and what the reader gets from it. Let the work do the impressing.
- Real numbers and facts instead of adjectives. "5 to 10 minutes and under 1 GB" beats
  "quick to set up".
- Be open about limits ("I haven't hosted it anywhere"). Hedge only when Patrick is
  actually unsure, and never twice in one paragraph.
- Dry humor, at most one aside per page, never at anyone's expense, never explained.
- Warm but not chatty. No filler, no reassurance, no flattery of the reader.
- Vary sentence length a little. Do not stack short punchy fragments; that is its own tic.

Lines in this voice: "I like to make things." / "I only put up what turned out." /
"Sometimes the answer means less than you'd hope." / "The code is MIT licensed, so take
whatever's useful."

### Banned words

delve, dive into, deep dive, leverage, robust, seamless, journey, passionate, unlock,
elevate, harness, empower, streamline, foster, navigate (as metaphor), landscape, tapestry,
testament, realm, cutting-edge, state-of-the-art, game-changer, innovative, comprehensive,
holistic, crucial, vital, pivotal, essential (as hype), world-class, best-in-class, next
level, synergy, ecosystem (as metaphor), curated, bespoke, thoughtfully, meticulously,
genuinely, truly, honestly, quietly, simply, "at its core", "in essence", "ultimately",
"it's worth noting", "in today's world", "whether you're a X or a Y", "digital home",
"my story", "my mission", "what drives me", "I believe in", "lifelong learner",
"results-driven", "detail-oriented", "dedicated", "driven". "Craft" is fine as a noun for
the things Patrick makes, never as a verb for writing or ideas.

### Banned patterns

- Em dashes and en dashes as punctuation.
- "Not just X, but Y", "it isn't X, it's Y", and any other forced contrast.
- Groups of exactly three used for rhythm. Three real items may be listed plainly.
- Hype or scene-setting openers, and openers that knock a straw man.
- Tidy summarizing closers, moral-of-the-story lines, slogans, colon-led aphorisms.
- Rhetorical questions as hooks. One plain question that points to a link is allowed per
  page.
- The same sentence opener three or more times in a row.
- Setup-and-punchline pairs where the second sentence repeats the first.
- Bold at the start of every bullet or paragraph. Bold almost nothing.
- Bullets for things that are really sentences.
- Emoji, exclamation points, capitals for emphasis, hashtags.
- Mission or value statements, and "about me" lines that could belong to anyone.
- Invented warmth ("Feel free to reach out", "Thanks for stopping by").
- Stacked hedges in one paragraph.
- Repeating an idea between Home and About, or between a page and its own summary.

### Rules

1. Never invent facts: no jobs, titles, employers, dates, numbers, credentials, opinions,
   motives or backstory. If a sentence needs a fact you don't have, leave it out and ask.
   Nothing in [brackets] may be published.
2. Keep structure the same (headings, order, links, buttons, front matter) unless asked to
   restructure.
3. Keep every number exactly as given. If two disagree, flag it; do not pick one.
4. Say each thing once. Prefer cutting to rewriting.
5. A page should read fine to someone who has never heard of Patrick. Define a technical
   term where it first appears, or avoid it.
6. US spelling.
7. Headlines and labels stay short.
8. When Patrick's own words are supplied, keep as much of them as possible.
9. Before finishing, check the draft against the banned words and patterns above.
10. Every project page says who it helps and what they can do with it.

## Work entries

The portfolio will cover software, data science, art, design and more. One Work page lists
every piece, grouped by kind. The kinds and their order are in `src/site.ts`.

- **Add a piece:** create `src/content/work/<name>.md`. The fields are defined and
  explained in `src/content.config.ts`. The file name becomes the address `/work/<name>/`.
- **Body structure:** the `summary` field says what it is in one line. The body opens with
  a few sentences on why it matters, with no heading, then "What's inside" and "Where to
  start" (or "See it" for art). Use `data-science-playbook.md` as the model.
- **Length:** short. The owner asked (2026-12-07) for why it exists, what it is used for,
  how it helps, and a brief list of contents. About 120 words of body is the target.
- **Drafts:** `draft: true` shows the piece in `npm run dev` only. It is left out of the
  published site, and the Work link in the navigation stays hidden while every piece is a
  draft. The draft's text is still readable in the public repository once pushed.
- Do not publish a page for a project whose repository is still private.

`data-science-playbook.md` was published on 2026-12-06. It gives no counts of examples or
templates, on purpose: the owner keeps adding to the playbook and wants the page generic so
visitors explore the repository (2026-12-07). Do not add counts back. This is an exception
to the "real numbers" rule, for numbers that go stale.

## Layout

- `src/site.ts`: site name, description, links, navigation list, and `kinds` taxonomy.
- `src/data/history.ts`: typed work history entries, shared by `/about/` and a future `/resume/`.
- `src/work.ts`: helpers for filtering, featuring, grouping, and stepping between work entries.
- `src/layouts/Base.astro`: the shared page shell (head, theme bootstrap, Speculation Rules prefetch, header, footer).
- `src/styles/global.css`: core design tokens, layout, buttons, rows, and print styles. Inlined into every page at build time (`inlineStylesheets: 'always'`), so keep it lean.
- `src/styles/prose.css`: Markdown long-form typography (`h2`-`h4`, code blocks, tables, blockquotes, figures), imported only through `Prose.astro` so non-Markdown pages do not pay for it.
- `src/components/RowList.astro`: the shared row pattern (`default`, `dated`, and `timeline` variants).
- `src/components/WorkList.astro`: maps `work` collection entries onto `RowList.astro`.
- `src/components/Prose.astro`: wraps Markdown `<Content />` with `prose.css`.
- `src/pages/`: one file per route (`index.astro`, `about.astro`, `work/[...slug].astro`, `404.astro`, plus zero-dependency `sitemap.xml.ts` and `robots.txt.ts`).
- `public/`: files copied as-is (adaptive `favicon.svg`, later the resume PDF).
- `.github/workflows/deploy.yml`: builds and publishes on every push to `main`.

## Common tasks

- **Add a page:** create `src/pages/<name>.astro` using the `Base` layout, then add it to
  `nav` in `src/site.ts` and to `src/pages/sitemap.xml.ts`.
- **Add a piece of work:** create `src/content/work/<name>.md`. Optional front matter
  supports `date`, `url` + `urlLabel` (for live demos), `repo`, `featured: true` (to pin
  on Home once there are more than 3 entries), `order`, and `draft: true`.
- **Edit text:** change the page file (or `src/data/history.ts` for work history) directly.
- **Change the look:** edit the variables in `src/styles/global.css`. Put heavier
  component-specific styles inside that component so unrelated pages stay fast.

## Commands

- `npm run dev`: local preview at http://localhost:4321
- `npm run build`: build to `dist/`; run this before committing to catch errors

## Planned, not built yet

Resume and work history (page plus PDF), more Work entries (including AI work), Art gallery,
Notes (dated ideas with a status label such as exploring / still believe this / outdated),
Blog. When adding Notes or Blog, use Astro content collections with Markdown files.

Design plan for these, so the site stays one system:

- **Resume and work history:** reuse `src/data/history.ts` with `RowList.astro`
  (`ordered variant="timeline"`). Print styles in `global.css` already format the page for paper/PDF.
- **Blog and Notes:** add a collection in `src/content.config.ts`, list entries with
  `RowList.astro` (`variant="dated"` and optional status `badges`), wrap `<Content />` in
  `Prose.astro`, and add published URLs to `src/pages/sitemap.xml.ts` (and an optional
  zero-dependency `src/pages/rss.xml.ts`).
- **Art:** add an `art` collection (or `Art` work entries) with Astro's built-in `astro:assets`
  `<Image>` for automatic WebP/AVIF and explicit dimensions (zero CLS), in a dedicated
  `ArtGallery.astro` component with scoped styles so other pages ship zero gallery CSS.
- **Components:** `src/components/RowList.astro` is the single row primitive for Work,
  timelines, Blog, and Notes; extend it rather than making a near copy.
