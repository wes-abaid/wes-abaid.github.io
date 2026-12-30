# Wes Abaid | Developer Portfolio

A personal portfolio for showcasing my work across game development, backend development, and AI engineering.

The site uses a responsive Bento Grid to organize projects, technical skills, work history, development benefits, and specialities. Astro generates the static pages, strict TypeScript checks the code, and Tailwind CSS, CSS Grid, and Flexbox provide the styling and layout. Lucide and Simple Icons provide interface and technology icons.

## Development status

The portfolio foundation is implemented. The dark default and light theme, navigation, and cards work locally. Professional Journey lists real work history. Featured projects include Attack of the Earthlings, Gamerize English Learning App, Freedom Strike, Genopets, and EvoCreo. The Overview Resume button is currently hidden. The [GitHub Pages](https://wes-abaid.github.io) deployment workflow is ready for its first authorized run.

## Local development

Use Node.js 24 LTS or Node.js 26 and npm.

```sh
npm ci
npm run dev
npm run check
npm run build
npm run preview
```

## Customization

| Change | Location |
| --- | --- |
| Name, initials, browser tab title, site URL, navigation, and SEO | [`src/config/site.ts`](src/config/site.ts) |
| Default theme and saved preference key | [`src/config/theme.ts`](src/config/theme.ts) |
| Colors, typography, spacing, borders, shadows, motion, and grid breakpoints | [`src/styles/global.css`](src/styles/global.css) |
| Card order, visibility, spans, grid positions, and minimum heights | [`src/config/layout.ts`](src/config/layout.ts) |
| Bio, domains, development benefits, contact, resume, and demo content | [`src/data/portfolio.ts`](src/data/portfolio.ts) |
| Featured projects and their display order | [`src/data/projects.json`](src/data/projects.json) |
| Specialities card summaries and dialog descriptions | [`src/data/specialty-descriptions.json`](src/data/specialty-descriptions.json) |
| Professional Journey work history | [`src/data/experience.json`](src/data/experience.json) |
| Technology names and logos | [`src/data/technologies.ts`](src/data/technologies.ts) |
| Illustration, favicon, resume PDF, and future static assets | [`public/`](public/) |

The grid uses one column below 640 px and 12 tracks at the tablet and desktop breakpoints. Reorder cards in the layout array to change reading and tab order. Set `visible: false` to hide a card. Use `columns`, `rows`, `column`, `row`, and `minHeight` per viewport to tune placement. Keep positions aligned with the configured track count and reading order. Featured projects and Professional Journey share the same height on tablet. On desktop, Featured projects spans four rows and Professional Journey spans three. Tech stack shows four skills per row and spans two rows on desktop. The Resume and Get in touch cards are disabled. The Game Development, Backend Development, and AI Engineering cards can be enabled through the layout configuration.

Edit [`src/data/specialty-descriptions.json`](src/data/specialty-descriptions.json) to change a specialty's `description` on the card or `detailedDescription` in the dialog. Wrap technology and platform names in `**` to highlight them. Rebuild and deploy the site to publish your edits.

Edit the specialty definitions in `src/data/portfolio.ts` to change roles, titles, and technologies. Each specialty's `technologies` uses IDs from `specialtyTechnologies` in `src/data/technologies.ts`. Set `profile.avatar` to change the circular portrait in Overview and the specialty dialogs. The current portrait is stored in `public/wes-abaid-portrait.webp`. Set `profile.linkedin` to update the LinkedIn link in Overview. Contact in the navigation and Overview opens the same dialog. Set `profile.email` to update the recipient for its Gmail option. Set `profile.whatsappNumber` to an international number with its country code to update the WhatsApp chat link in the dialog. Set `profile.discordUrl` to open a Discord profile. With only `profile.discordUsername` configured, the dialog displays the username and the button opens Discord and copies the username when clipboard access is available. Configured contact links open in a new tab. To replace the resume, put the new PDF in `public/documents/` and update `profile.resume.url` to its `/documents/` path. Set `profile.resume.filename` to the name visitors should see when they download it. Set `site.showOverviewResume` to `true` in `src/config/site.ts` to show the Overview Resume button.

Edit [`src/data/projects.json`](src/data/projects.json) to update Featured projects. Change `link.url` for the destination, `description` for the preview, and `detailedDescription` for the dialog. The array order sets the display order. Rebuild and deploy the site to publish your edits. Each entry needs a unique `id`, a `title`, an `image` with alternative text, at least one tag, a short `description`, a `detailedDescription`, and a `link`. Use `\n\n` between paragraphs in `detailedDescription`. Add optional `technologies`, `platforms`, or a `youtubeId` for a video that allows embedding. Store images in `public/projects/` and use a `/projects/` path. Set `image.placeholder` for temporary artwork and `placeholder` for a sample entry. Use `link.url` for a project website or `link.card` and `link.label` for a related portfolio section. Project links in previews and details dialogs open in a new tab.

Edit [`src/data/experience.json`](src/data/experience.json) to update Professional Journey. Keep the newest role first. The card displays `role`, `organization`, and any optional `description`. The `period` field stores the employment dates for reference.

Edit `src/data/technologies.ts` to change Tech stack. Extra logos are stored in `public/technologies/`. [C# from Devicon](https://github.com/devicons/devicon/blob/master/icons/csharp/csharp-original.svg), [Phaser brand assets](https://phaser.io/download/logo), [libGDX brand assets](https://libgdx.com/brand/), and [Codex app icon](https://a.storyblok.com/f/310467/816x816/de8be483d3/codex-app.png).

## Deployment

The repository is configured for the root of [`wes-abaid.github.io`](https://wes-abaid.github.io), with `develop` as the production branch. Pushes to `develop` automatically install locked dependencies, check the code, build `dist/`, and publish the artifact. For a manual deployment, run **Deploy portfolio to GitHub Pages** from the Actions tab and select `develop`.

When enabling publishing, select **GitHub Actions** under **Settings → Pages** and restrict the `github-pages` environment to deployments from `develop`. Keep the workflow definition in sync on the default branch so manual runs there use the current branch restriction. See the [Astro GitHub Pages guide](https://docs.astro.build/en/guides/deploy/github/) for repository setup.
