# Wes Abaid | Developer Portfolio

A personal portfolio for showcasing my work across game development, backend development, and AI engineering.

The site uses a responsive Bento Grid to organize projects, technical skills, work history, development benefits, and specialities. Astro generates the static pages, strict TypeScript checks the code, and Tailwind CSS, CSS Grid, and Flexbox provide the styling and layout. Lucide and Simple Icons provide interface and technology icons.

## Development status

The portfolio foundation is implemented. The dark default and light theme, navigation, and cards work locally. Professional Journey lists real work history. Projects are awaiting real content. The Overview Resume button is currently hidden. The [GitHub Pages](https://wes-abaid.github.io) deployment workflow is ready for its first authorized run.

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
| Name, initials, site URL, navigation, and SEO | [`src/config/site.ts`](src/config/site.ts) |
| Default theme and saved preference key | [`src/config/theme.ts`](src/config/theme.ts) |
| Colors, typography, spacing, borders, shadows, motion, and grid breakpoints | [`src/styles/global.css`](src/styles/global.css) |
| Card order, visibility, spans, grid positions, and minimum heights | [`src/config/layout.ts`](src/config/layout.ts) |
| Bio, domains, development benefits, projects, experience, contact, resume, and demo content | [`src/data/portfolio.ts`](src/data/portfolio.ts) |
| Technology names and logos | [`src/data/technologies.ts`](src/data/technologies.ts) |
| Illustration, favicon, resume PDF, and future static assets | [`public/`](public/) |

The grid uses one column below 640 px and 12 tracks at the tablet and desktop breakpoints. Reorder cards in the layout array to change reading and tab order. Set `visible: false` to hide a card. Use `columns`, `rows`, `column`, `row`, and `minHeight` per viewport to tune placement. Keep positions aligned with the configured track count and reading order. Featured projects and Professional Journey share the same height on tablet. On desktop, Featured projects spans four rows and Professional Journey spans three. Tech stack shows four skills per row and spans two rows on desktop. The Resume and Get in touch cards are disabled. The Game Development, Backend Development, and AI Engineering cards can be enabled through the layout configuration.

Set `profile.specialties` to change the role links in About me and the cards in Specialities. Each specialty's `projectId` links to the corresponding Featured projects entry. Set `profile.avatar` to change the circular image in Overview. The current portrait is stored in `public/wes-abaid-portrait.webp`. Set `profile.linkedin` to update the LinkedIn link in Overview. Contact in the navigation and Overview opens the same dialog. Set `profile.email` to update the recipient for its Gmail option. Set `profile.whatsappNumber` to an international number with its country code to update the WhatsApp chat link in the dialog. Set `profile.discordUrl` to enable the Discord option. Configured contact links open in a new tab. To replace the resume, put the new PDF in `public/documents/` and update `profile.resume.url` to its `/documents/` path. Set `profile.resume.filename` to the name visitors should see when they download it. Set `site.showOverviewResume` to `true` in `src/config/site.ts` to show the Overview Resume button.

To replace a Featured projects placeholder, edit its title, description, image, and URL in `src/data/portfolio.ts`, then remove its `placeholder` flag. Store project images in `public/projects/` and use a `/projects/` path. Placeholder links open related portfolio sections.

Edit the `experience` array in `src/data/portfolio.ts` to update Professional Journey. List the newest role first. The card displays each role, company, and any optional description.

Edit `src/data/technologies.ts` to change Tech stack. Extra logos are stored in `public/technologies/`. [C# from Devicon](https://github.com/devicons/devicon/blob/master/icons/csharp/csharp-original.svg), [Phaser brand assets](https://phaser.io/download/logo), [libGDX brand assets](https://libgdx.com/brand/), and [Codex app icon](https://a.storyblok.com/f/310467/816x816/de8be483d3/codex-app.png).

## Deployment

The repository is configured for the root of [`wes-abaid.github.io`](https://wes-abaid.github.io), with `develop` as the production branch. Pushes to `develop` automatically install locked dependencies, check the code, build `dist/`, and publish the artifact. For a manual deployment, run **Deploy portfolio to GitHub Pages** from the Actions tab and select `develop`.

When enabling publishing, select **GitHub Actions** under **Settings → Pages** and restrict the `github-pages` environment to deployments from `develop`. Keep the workflow definition in sync on the default branch so manual runs there use the current branch restriction. See the [Astro GitHub Pages guide](https://docs.astro.build/en/guides/deploy/github/) for repository setup.
