# portfolio.nirbhaykwatra.com

Personal portfolio built with [Astro](https://docs.astro.build). Project write-ups are MDX.

- [Commands](#commands)
- [Before you publish](#before-you-publish)
- [Authoring project posts](#authoring-project-posts)
- [Technical Info](#technical-info)

## Commands

| Command | Does |
| --- | --- |
| `npm install` | Installs dependencies |
| `npm run dev` | Local site at `localhost:4321`, drafts visible |
| `npm run new:project -- my-slug` | Creates a new draft write-up |
| `npm run build` | Builds to `dist/`, drafts left out |
| `npm run preview` | Serves the built site |

## Before you publish

1. Fill in your email, GitHub, LinkedIn and resume path in `src/consts.ts`.
2. Check the wording in `src/pages/index.astro` and `src/pages/about.astro`.
3. Delete the `sample-*` folders in `src/content/projects/` when you no longer need them.
4. Make sure the `PUBLIC_UMAMI_SRC` and `PUBLIC_UMAMI_ID` repository variables are set (see
   [Deployment](#deployment)).

## Authoring project posts

### Writing a project

Each project is a folder in `src/content/projects/`, with its images and clips beside `index.mdx`.
The folder name becomes the URL.

The frontmatter at the top of the file produces the page header (every field is listed in the
[Frontmatter reference](#frontmatter-reference) below):

- `glance` is the Quick Glance box. Use `stackLabel: 'Core skills'` for non-code work.
- `summary` is the recruiter summary: an `overview` plus up to three `highlights`.
  Over 80 words in total fails the build.
- `featured: true` shows it on the home page (the four newest featured projects).
- `draft: true` hides it from the built site.

### Frontmatter reference

The rules live in `src/content.config.ts`, and an invalid file fails the build with a message naming
the field. `templates/project/index.mdx` is a ready-made starting point.

#### Top level

| Field | Required | Type | What it does |
| --- | --- | --- | --- |
| `title` | Yes | string | Page heading and card title. |
| `tagline` | Yes | string | One-line description shown on project cards and under the title. |
| `date` | Yes | date (`2026-01-31`) | Used for sorting (newest first) and for choosing the newest featured projects. |
| `disciplines` | Yes | list, at least one | Kinds of work, used for tags and the filter on `/projects/`. Allowed values: `game`, `fullstack`, `level`, `writing` (defined in `DISCIPLINES` in `src/consts.ts`). |
| `featured` | No (`false`) | boolean | `true` shows the project on the home page (the four newest featured). |
| `draft` | No (`false`) | boolean | `true` leaves the project out of the production build. It still shows under `npm run dev`. |
| `cover` | No | image path (`'./cover.png'`) | Cover image on the project card and the top of the page. Without it, cards show a placeholder. |
| `coverAlt` | Required if `cover` is set | string | Alt text for the cover. The build fails if `cover` has no `coverAlt`. |
| `glance` | Yes | object | The Quick Glance box. See below. |
| `summary` | Yes | object | The recruiter summary. See below. |
| `links` | No (`[]`) | list | Buttons in the project header. See below. |

#### `glance`

| Field | Required | Type | What it does |
| --- | --- | --- | --- |
| `duration` | Yes | string | Length of the project, e.g. `'3 months'`. Shown on project cards, and in the Quick Glance box unless `detailedDuration` is set. |
| `detailedDuration` | No | string | A more precise duration (e.g. `'Jan to Mar 2026, part-time'`). Replaces `duration` in the Quick Glance box only. Cards still show `duration`. |
| `team` | Yes | positive integer | Team size. `1` is shown as solo work, anything else as a team count. |
| `role` | No | string | Your role. The "My role" row is hidden when omitted. |
| `stackLabel` | No (`'Tech stack'`) | string | Label for the stack row. Use `'Core skills'` for non-code work. |
| `stack` | Yes | list, at least one | Tools, languages or skills, shown as small tags. |

#### `summary`

| Field | Required | Type | What it does |
| --- | --- | --- | --- |
| `overview` | Yes | string | What you made, for whom, and why it mattered. |
| `highlights` | No (`[]`) | list, at most 3 | Short bullet points for the strongest results. |

`overview` and all `highlights` together may not exceed 80 words (`SUMMARY_WORD_LIMIT` in
`src/consts.ts`), or the build fails.

#### `links`

Each entry needs both fields:

| Field | Type | What it does |
| --- | --- | --- |
| `label` | string | Button text, also the label recorded in analytics (e.g. `'Source code'`, `'Play on itch.io'`). |
| `url` | full URL | Where the button goes. Must be a valid URL including `https://`. |

#### Example

```yaml
---
title: 'Project title'
tagline: 'One sentence on what it is.'
date: 2026-01-01
disciplines: [game, level]
featured: true
draft: false
cover: './cover.png'
coverAlt: 'What the cover image shows'

glance:
  duration: '3 months'
  detailedDuration: 'Jan to Mar 2026, part-time'
  team: 4
  role: 'Gameplay programmer'
  stackLabel: 'Tech stack'
  stack: ['Unity', 'C#']

summary:
  overview: 'What you made, for whom, and why it mattered.'
  highlights:
    - 'The most impressive thing you did.'

links:
  - label: 'Source code'
    url: 'https://github.com/...'
---
```

Everything below the frontmatter is the Detailed Process essay. `##` and `###` headings build the
contents list (shown when there are three or more). No section structure is required.

### Blocks

These work in any write-up without importing them. Media files do need an import:

```mdx
import shot from './shot.png';
import clip from './clip.mp4';

<Figure src={shot} alt="What it shows" caption="Why it matters" />

<Video src={clip} label="What it shows" caption="..." />
<Video src={clip} loop label="What it shows" />   {/* silent loop, instead of a GIF */}

<YouTube id="VIDEO_ID" title="What it shows" caption="..." />

<Gallery caption="...">
  <Figure src={shot} alt="..." />
  <Figure src={shot} alt="..." />
</Gallery>

<Note title="Why a custom A* grid">Explanation.</Note>
```

Add `wide` to `Figure`, `Video`, `YouTube` or `Gallery` to extend past the text column.

Code blocks are ordinary fenced blocks. Wrap one in `Snippet` for a file name and caption, and
keep the blank lines around the fence:

````mdx
<Snippet title="Pathfinder.cs" caption="...">

```csharp
// code
```

</Snippet>
````

`Excerpt` sets a passage of your own writing in a serif:

```mdx
<Excerpt source="Chapter 2">

The passage.

</Excerpt>
```

Prefer MP4 over GIF (much smaller), and use YouTube for long videos so they stay out of the repository.

### What gets tracked in a write-up

Analytics work on write-ups automatically, so there is nothing to add to a post:

- Scroll depth and time on the page are recorded for every post.
- Each `##` / `###` heading is recorded the first time a visitor scrolls to it, so give headings
  meaningful names. They appear in the analytics as section IDs.
- `<Video>` plays are recorded by its `label`, and `<YouTube>` interactions by its `title`. Keep
  those descriptive. Looping clips (`loop`) are not counted.
- Links listed under `links` in the frontmatter are recorded as project-link clicks, labelled with
  the link's `label`.
- Links to other sites, and links to `.pdf` or `.zip` files, in the body text are recorded
  automatically.

### Drafts

**Drafts are hidden, not secret.** Their pages are not built, but images and clips they import can
still be copied into `dist/` under hashed names. Keep anything confidential out of the repository
until you are allowed to publish it.

## Technical Info

### Where things live

| Path | Contains |
| --- | --- |
| `src/consts.ts` | Name, links, kinds of work and their colours |
| `src/content.config.ts` | Frontmatter rules |
| `src/styles/global.css` | Colours, fonts, write-up typography |
| `src/components/mdx/` | The blocks above |
| `src/lib/analytics.ts` | `track()` helper that sends a custom event to Umami |
| `src/scripts/tracking.ts` | Site-wide tracking: outbound links, scroll depth, time on page, videos |
| `.github/workflows/deploy.yml` | Builds the site and deploys it to GitHub Pages |
| `templates/project/` | Starting point used by `new:project` |

### Deployment

The site is fully static (`output: 'static'`). GitHub Actions builds it and GitHub Pages serves it.
There is no server-side code, and filtering and sorting on `/projects/` run in the browser.

- **Workflow:** `.github/workflows/deploy.yml` runs on every push to `main` (and manually from the
  Actions tab). It builds with `withastro/action` and publishes with `actions/deploy-pages`.
- **Drafts:** the workflow runs a production build, so drafts are left out. Never deploy the output
  of `npm run dev`.
- **Pages settings:** under **Settings → Pages**, set the source to **GitHub Actions**, set the
  custom domain to `portfolio.nirbhaykwatra.com` and turn on **Enforce HTTPS**.
- **DNS:** `CNAME portfolio → <github-username>.github.io`.
- **Build-time variables:** set these under **Settings → Secrets and variables → Actions →
  Variables**. They are variables, not secrets, because they end up in the public HTML.

  | Variable | Value |
  | --- | --- |
  | `PUBLIC_UMAMI_SRC` | `https://analytics.nirbhaykwatra.com/script.js` |
  | `PUBLIC_UMAMI_ID` | The Website ID from the Umami dashboard |

  If either is missing, the build succeeds but the tracker is left out.

### Analytics

Analytics use a self-hosted [Umami](https://umami.is) instance at
`https://analytics.nirbhaykwatra.com`, running on a Hetzner VPS. It is cookieless, so no consent
banner is needed. This repository only loads the tracker. The Umami server is a separate
deployment (see [Running Umami](#running-umami-vps)).

#### How it is wired

| Piece | Where | Does |
| --- | --- | --- |
| Tracker `<script>` | `src/components/BaseHead.astro` | Pageviews, referrers, UTM parameters, country, device, Web Vitals, JS errors |
| `track()` helper | `src/lib/analytics.ts` | Sends a custom event; does nothing if Umami isn't loaded (dev, ad blockers, Do Not Track) |
| Site-wide tracking | `src/scripts/tracking.ts`, loaded from `src/layouts/Base.astro` | Outbound and download clicks, scroll depth, time on page, sections reached, video plays |
| `data-umami-event` attributes | `src/components/ContactLinks.astro`, `src/pages/projects/[...slug].astro` | Contact, résumé and project-link clicks |
| Filter and sort events | `src/pages/projects/index.astro` | `project-filter`, `project-sort` |
| 404 event | `src/pages/404.astro` | `not-found` with the path and referrer |

The tracker only loads in production builds (`import.meta.env.PROD`) and only reports for the
site's own hostname (`data-domains`). Local dev, `npm run preview` and forks don't send data.

The generic click handler in `tracking.ts` skips links that already have `data-umami-event`, so
nothing is counted twice.

#### Events

| Event | Properties | Fired when |
| --- | --- | --- |
| `contact-click` | `method` (`email`, `github`, `linkedin`) | A contact link is clicked |
| `resume-download` | `method` | The résumé button is clicked |
| `file-download` | `file`, `page` | Any other `.pdf` or `.zip` link is clicked |
| `outbound-click` | `host`, `url`, `page` | A link to another site is clicked |
| `project-link-click` | `project`, `label` | A link in a project's header (live, source, play) is clicked |
| `project-filter` | `filter` | A discipline filter is chosen |
| `project-sort` | `sort` | The sort order is changed |
| `scroll-depth` | `depth` (25, 50, 75, 100), `page` | The visitor first scrolls past each mark |
| `time-on-page` | `seconds` (30, 60, 120, 300), `page` | Visible time on the page reaches each mark |
| `section-reached` | `section`, `page` | A `##` or `###` heading in a write-up scrolls into view |
| `video-play` | `video`, `provider` (`native`, `youtube`), `page` | A `<Video>` starts (looping clips are skipped) or a YouTube embed is clicked |
| `not-found` | `path`, `referrer` | The 404 page loads |

`video-play` for YouTube is a proxy: the iframe is cross-origin, so the site detects focus moving
into it, which can also be a click on another player control.

#### Adding a new event

For a link or button, add attributes in the markup. No JavaScript is needed:

```astro
<a href="..." data-umami-event="my-event" data-umami-event-label="Something">...</a>
```

From a script, use the helper:

```ts
import { track } from '../lib/analytics';

track('my-event', { label: 'Something' });
```

Keep event names in `kebab-case` and property values to strings, numbers or booleans.

#### Campaign links (UTM)

UTM parameters are tags you add to the end of a link you hand out. When someone lands on the site
through that link, Umami reads the tags from the URL and files the visit under them. That is how
you find out which résumé, application or profile a visit came from. Nothing needs to be set up on
the site. The tracker already reads them, and GitHub Pages ignores query strings.

```text
https://portfolio.nirbhaykwatra.com/?utm_source=resume&utm_medium=pdf&utm_campaign=acme-studios
```

##### The five parameters

Umami recognises these five. All of them are optional, but you should always set the first three.

| Parameter | Answers | Use it for | Example |
| --- | --- | --- | --- |
| `utm_source` | **Where** the link lives | The platform or document that holds the link | `resume`, `linkedin`, `github`, `email`, `application`, `itchio` |
| `utm_medium` | **What kind** of placement it is | The channel type, from a small fixed list | `pdf`, `profile`, `signature`, `form`, `message`, `post` |
| `utm_campaign` | **Why** you sent it | One specific effort: a studio, a job application, a event | `acme-studios`, `gdc-2027`, `jam-season` |
| `utm_content` | **Which version** of the link | Telling apart two links within the same campaign | `cover-letter`, `resume-header`, `resume-footer`, `v2` |
| `utm_term` | **Which keyword or role** | The role or theme the link was aimed at | `gameplay-programmer`, `tools-engineer`, `level-designer` |

Source, medium and campaign are the ones you will use in almost every link. Use `utm_content` only
when you put two links to the same site in one place and want to know which one was clicked. Use
`utm_term` only if you want to compare roles. It was designed for paid-search keywords, so for a
portfolio it is simply a free label.

##### Naming rules

Umami treats `LinkedIn`, `linkedin` and `Linkedin` as three different values, so consistency matters more than the exact names.

- Use lowercase only.
- Use hyphens instead of spaces (`acme-studios`, not `Acme Studios`).
- Stick to a small, fixed set of `utm_source` and `utm_medium` values (the table below). Add a new
  value only when none fits.
- Keep `utm_campaign` short and specific. A studio name or an application is enough. Add a year or
  month if you apply to the same place more than once (`acme-studios-2027-03`).
- The values are visible to anyone who sees the link, so don't put anything private in them. A
  studio name is fine. A recruiter's name, a salary figure or an internal note is not.
- Don't add UTM parameters to links between pages of your own site. They would start a new
  attribution and overwrite the real source.

##### Standard values

| Link lives in | `utm_source` | `utm_medium` |
| --- | --- | --- |
| Résumé PDF | `resume` | `pdf` |
| Cover letter | `cover-letter` | `pdf` |
| Job application form | `application` | `form` |
| LinkedIn profile | `linkedin` | `profile` |
| LinkedIn message or post | `linkedin` | `message` / `post` |
| GitHub profile README | `github` | `profile` |
| itch.io page | `itchio` | `profile` |
| Email signature | `email` | `signature` |
| Direct email to a studio | `email` | `message` |
| Business card or QR code | `card` | `print` |

##### Examples

A résumé sent to one studio, with the version of the link and the role it targets:

```text
https://portfolio.nirbhaykwatra.com/?utm_source=resume&utm_medium=pdf&utm_campaign=acme-studios&utm_term=gameplay-programmer
```

Two links in the same résumé, so the report shows which was clicked:

```text
...?utm_source=resume&utm_medium=pdf&utm_campaign=acme-studios&utm_content=header
...?utm_source=resume&utm_medium=pdf&utm_campaign=acme-studios&utm_content=project-link
```

A deep link to a single write-up, which is useful when an application asks for one specific piece
of work:

```text
https://portfolio.nirbhaykwatra.com/projects/sample-game/?utm_source=application&utm_medium=form&utm_campaign=acme-studios
```

Permanent profile links need only source and medium, since there is no specific campaign:

```text
https://portfolio.nirbhaykwatra.com/?utm_source=linkedin&utm_medium=profile
```

##### Building a link

Use this template, and drop the parts you don't need:

```text
https://portfolio.nirbhaykwatra.com/<optional-path>/?utm_source=<source>&utm_medium=<medium>&utm_campaign=<campaign>&utm_content=<content>&utm_term=<term>
```

The first parameter follows `?`, and every later one follows `&`. Keep a short list of the links
you have sent (in a note or spreadsheet) so you can match campaign names to what you see in Umami.

##### Reading the results

In the Umami dashboard, open the **UTM** report for the website. It breaks visits down by each of
the five parameters. Click a value to filter the whole dashboard, then check:

| Question | Where to look |
| --- | --- |
| Which application got a visit? | Filter `utm_campaign` = the studio, then look at Pages |
| Did they read a write-up or contact me? | Same filter, then Events: `scroll-depth`, `contact-click`, `resume-download` |
| Does the résumé or LinkedIn send more people? | Compare `utm_source` values |
| Which of two links in a document was used? | Compare `utm_content` values |

Notes on how it behaves:

- A visit is attributed from the **landing** URL. Pages the visitor opens afterwards stay in the
  same visit, so a contact click three pages later is still credited to the campaign.
- If a link has no UTM parameters, the visit appears under **Referrers** instead (or as direct
  traffic). Links opened from a PDF viewer, an email client or a messaging app often have no
  referrer, which is exactly why tagged links are worth using.
- Don't add `data-exclude-search` to the tracker tag, or Umami will drop the query string and every
  UTM parameter with it.
- The site's canonical URL is built from the path only, so tagged links don't create duplicate pages
  for search engines.

Don't add `data-exclude-search` to the tracker tag. It would strip the UTM parameters.

#### Reading the data

Dashboard reports at `https://analytics.nirbhaykwatra.com`:

| Question | Report |
| --- | --- |
| Which projects get looked at? | Pages |
| Where do visitors come from, and which application worked? | Referrers, UTM / Campaigns |
| Are write-ups actually read? | Events: `scroll-depth`, `time-on-page`, `section-reached` |
| Are visitors getting in touch? | Events: `contact-click`, `resume-download`, `project-link-click` |
| Which kinds of work interest visitors? | Events: `project-filter` |
| Where do visitors drop off? | Funnels: `/` → `/projects/` → a project → `contact-click` |
| Is anything broken? | Events: `not-found`; Errors and Performance reports |

#### Running Umami (VPS)

Umami runs from Docker Compose in `/opt/umami/` on the Hetzner VPS: the
`ghcr.io/umami-software/umami:postgresql-latest` image plus Postgres 17, bound to `127.0.0.1:3000`.
DNS has an `A` record for `analytics.nirbhaykwatra.com` pointing at the VPS. Caddy terminates TLS
and proxies to Umami:

```caddyfile
analytics.nirbhaykwatra.com {
	encode zstd gzip
	reverse_proxy 127.0.0.1:3000
}
```

| Task | Command (in `/opt/umami`) |
| --- | --- |
| Start or apply changes | `docker compose up -d` |
| Update Umami | `docker compose pull && docker compose up -d` |
| Back up the database | `docker compose exec -T db pg_dump -U umami umami \| gzip > /var/backups/umami-$(date +%F).sql.gz` |
| Reload Caddy after editing the Caddyfile | `sudo systemctl reload caddy` |

Secrets (`DB_PASSWORD`, `APP_SECRET`) live in `/opt/umami/.env` on the server, never in this
repository. If you set `TRACKER_SCRIPT_NAME` in the compose file, update `PUBLIC_UMAMI_SRC` to match.

#### Checking it works

1. Deploy, then open the live site with Umami's **Realtime** view beside it.
2. Click a contact link, scroll a project page, play a video and request a bad URL.
3. Each action should appear as an event within a few seconds.

If nothing arrives, check that both repository variables are set, that the build ran after you set
them, and that an ad blocker isn't blocking `analytics.nirbhaykwatra.com`.
```