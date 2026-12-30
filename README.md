# Srinaath Chakravarthi G — portfolio

Use Node 24 and npm. Run `npm ci`, then `npm run dev`. Run `npm run build` for TypeScript checks and a static build in `dist/`. Use `npm run preview` to test it. Verify navigation, tab order, Escape in case studies, reduced motion and narrow screens after layout changes.

## Content

- Edit education, activities, profile links and journal entries in `src/data/profile.ts`. Empty email and résumé fields and the empty article list hide those features. Supply a bare email address and a résumé URL. For a verified certificate, set the activity’s certificate field to a unique, embeddable URL such as `./certificates/event.pdf` in public assets.
- Add skills in `src/data/skills.ts` and project records in `src/data/projects.ts`. Use URL-safe project IDs. Place each screenshot at `public/<id>.webp` (1440 × 950 by default). Link directly to a study with `#study/<id>`.
- FloorCast uses a frame of its repository’s docs/rush.gif. CineMind shows search and discovery from the local `dev:demo` catalog at commit `d78c6e3`. Minus One shows a three-round transcript from the C++14 CLI at commit `4e97653`, with opponent seed 42. Refresh these assets from the respective repositories when UI or functionality changes.
- Design tokens and responsive rules live in `src/style.css`. The hero uses transparent WebP portraits at 1122 × 1402 and 656 × 820 in `public/portrait.webp` and `public/portrait-small.webp`. Keep their aspect ratio and the breakpoint in `src/Hero.tsx` and `index.html` in sync. Update the 1200 × 630 social image in `public/share.jpg` and metadata in `index.html` if branding changes.

## GitHub Pages

The Publish portfolio workflow builds on every push to main and retains the github-pages artifact for seven days. Until Pages is enabled, automatic runs skip publication. For the first deployment, select GitHub Actions under Settings → Pages, then choose Actions → Publish portfolio → Run workflow on main. Subsequent pushes deploy automatically. The account must support Pages for the repository’s visibility. The workflow derives the project path from the repository name. For a custom domain or a local build after a rename, set SITE_URL to the full published URL including the trailing slash. The build emits the canonical URL, structured data, sitemap and robots file. GitHub Pages serves project files beneath the repository path, so domain-wide robots rules belong at the account site root.
