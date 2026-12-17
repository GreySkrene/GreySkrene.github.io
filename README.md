# Andrew Moss — Personal site

The source for [andrewmoss.click](https://andrewmoss.click/), hosted with GitHub Pages.

## Portfolio

**[Open the professional portfolio →](https://andrewmoss.click/portfolio/)**

## Structure

- `/` — domain home and directory
- `/portfolio/` — professional portfolio covering AI automation, developer tooling, private product case studies, and open-source work
- Future standalone pages can be added as sibling directories, such as `/projects/example/`.

The portfolio uses the Forma design: expressive serif typography, a reflective interactive sculpture, and a horizontal project gallery. Its original gentle pointer movement and “Shift perspective” control are preserved. The matching domain home is a lightweight, JavaScript-free directory for this portfolio and future sites, with original sculptural artwork.

## Add another site

1. Add the site's content under its own directory, such as `/projects/example/`, with an `index.html` entry point.
2. Add a `.site-entry` inside `.site-directory` in the root `index.html`, linking to the real destination. Only list published pages; do not add placeholder links.
3. Add the new canonical URL to `sitemap.xml`, verify its navigation and assets, then commit and push together.

The root landing page and 404 page share `styles.css`. Stable font assets live in `assets/fonts/` and are refreshed by the build. Run `npm run test:home` against the production preview to check the landing page, navigation to/from the portfolio, and the 404 layout.

## Develop and publish

The editable portfolio source is in `portfolio-src/`. Vite generates the static page and bundled assets; Three.js powers the decorative sculpture. Text is pre-rendered into HTML, fonts are self-hosted, and a static illustration remains available without WebGL.

```sh
npm ci
npm run build
npm run preview
```

Open `http://127.0.0.1:4322/portfolio/`. Use `npm.cmd` instead of `npm` if Windows PowerShell blocks `npm.ps1`. `npm run dev` runs the editable portfolio alone on port 4321. `npm run test:browser` checks the production preview; set `PORTFOLIO_URL` to test a deployed site instead.

Commit the generated `portfolio/index.html`, `portfolio/assets/forma/`, and `portfolio/forma-build.json` alongside source changes. The build removes only obsolete assets listed in that manifest. It does not alter domain settings, the root directory page, existing images, or other sites.

GitHub Pages continues publishing directly from `main` at the repository root. No Actions configuration or DNS changes are needed. `CNAME`, HTTPS, and `/portfolio/` routing remain as before.

Dependency license notices are in `portfolio/licenses/`. Project artwork is conceptual illustration, not a screenshot or a claim that private product source is public. Other design experiments remain outside this repository.
