# juniorgutierrez.com

Personal portfolio of Junior Gutiérrez. Static Astro site, TypeScript, and vanilla CSS.

## Local development

Requires Node.js 24 and npm.

```sh
npm ci
npm run dev
npm run check
npm run build
npm run preview
```

## Content

- `src/data/profile.ts`: professional experience, education, projects, academic activities and skills.
- `src/pages/index.astro`: portfolio.
- `src/pages/cv.astro`: accessible HTML résumé.
- `public/Junior_Gutierrez_CV.pdf`: downloadable résumé; update alongside the site content.
- `scripts/generate_cv.py`: optional PDF generator from the built HTML résumé (see script instructions).

## Deployment

GitHub Actions checks and builds pull requests. The deployment job only runs for the main branch, after a successful build. GitHub Pages must use GitHub Actions as its publishing source. The existing custom domain is retained via `public/CNAME` and Astro's canonical site URL. No DNS changes are needed for the redesign.

The original template license is retained in LICENSE for historical attribution.

## Replacing the old template safely

Use a fresh clone, then create a new branch before replacing the tracked template files:

```sh
git switch -c redesign/astro-portfolio
git rm -r .
# Extract this project's ZIP into the repository root (including .github).
npm ci
npm run check
npm run build
git add -A
git commit -m "Rebuild portfolio with Astro"
git push -u origin redesign/astro-portfolio
gh pr create --base main --head redesign/astro-portfolio --title "Rebuild personal portfolio with Astro" --body "Static portfolio redesign; deploy only after merge to main."
```

Review the diff and the PR validation before merging. Do not change the Pages source or domain during review.

## Icon credits

Technology logos from [Devicon](https://devicon.dev/) v2.18.0 (MIT); UI icons from [Lucide](https://lucide.dev/) v1.96.0 (ISC). The selected icons are bundled into a local SVG sprite; no third-party icon requests are needed. See `licenses/`.
