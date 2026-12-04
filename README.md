# portfolio.nirbhaykwatra.com

Personal portfolio built with [Astro](https://docs.astro.build). Project write-ups are MDX.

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

## Writing a project

Each project is a folder in `src/content/projects/`, with its images and clips beside `index.mdx`.
The folder name becomes the URL.

The frontmatter at the top of the file produces the page header:

- `glance` is the Quick Glance box. Use `stackLabel: 'Core skills'` for non-code work.
- `summary` is the recruiter summary: an `overview` plus up to three `highlights`.
  Over 80 words in total fails the build.
- `featured: true` shows it on the home page (the four newest featured projects).
- `draft: true` hides it from the built site.

Everything below the frontmatter is the Detailed Process essay. `##` and `###` headings build the
contents list (shown when there are three or more). No section structure is required.

## Blocks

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

## Where things live

| Path | Contains |
| --- | --- |
| `src/consts.ts` | Name, links, kinds of work and their colours |
| `src/content.config.ts` | Frontmatter rules |
| `src/styles/global.css` | Colours, fonts, write-up typography |
| `src/components/mdx/` | The blocks above |
| `templates/project/` | Starting point used by `new:project` |

**Drafts are hidden, not secret.** Their pages are not built, but images and clips they import can
still be copied into `dist/` under hashed names. Keep anything confidential out of the repository
until you are allowed to publish it.
