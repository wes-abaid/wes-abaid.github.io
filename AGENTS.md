# Repository guidelines

## Architecture

- Keep this an Astro static site for GitHub Pages. Astro components are the default for pages, navigation, and cards.
- Keep card presentation in `src/components/cards/`, shared components in `src/components/`, and page composition in `src/pages/` and `src/layouts/`.
- Keep site and theme settings in `src/config/` and portfolio content in `src/data/`. Label sample content and use an empty state when real profile details are unavailable.
- Register card order, visibility, and viewport placement in `src/config/layout.ts`. Preserve reading and keyboard order when changing grid positions.
- Put theme tokens, responsive rules, and shared styles in `src/styles/global.css`. Use Tailwind utilities for local composition. Check both color themes when changing palette values.
- Keep primary content in the static HTML. Use isolated, visibility-hydrated islands for interactive demos. Add engines such as Three.js, Phaser, or Unity WebGL only when a specific demo needs them. Store public runtime assets by demo under `public/demos/`.
- Keep backend services and private credentials outside the static site. Any future AI integration requiring secrets needs a separately hosted server endpoint. Environment values exposed to browser code are public.

## Development

- Use npm, the lockfile, and strict TypeScript. Prefer clear component names and typed, content-driven props.
- Run `npm run check` and `npm run build` before handing off changes. Verify visual and interactive changes through the browser at mobile, tablet, and desktop widths.
- Support keyboard access, visible focus, reduced motion, and narrow screens. Keep assets small and defer noncritical media and interactive code.
- Keep implementation progress in `PLANS.md` and record public setup and customization changes in `README.md`.
- Get explicit approval before committing, pushing, or deploying the portfolio.
