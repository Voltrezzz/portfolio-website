# Srinaath Chakravarthi G — portfolio

Use Node 24 and npm. Run `npm ci`, then `npm run dev`. Run `npm run build` for TypeScript checks and a static build in `dist/`. Use `npm run preview` to test it. Verify navigation, tab order, Escape in case studies, reduced motion and narrow screens after layout changes.

## Content

- Edit education, activities, profile links and journal entries in `src/data/profile.ts`. Empty email and résumé fields and the empty article list hide those features. Supply a bare email address and a résumé URL. For a verified certificate, set the activity’s certificate field to a unique, embeddable URL such as `./certificates/event.pdf` in public assets.
- Add skills in `src/data/skills.ts` and project records in `src/data/projects.ts`. Use URL-safe project IDs. Place each screenshot at `public/<id>.webp` (1440 × 950 by default). Link directly to a study with `#study/<id>`.
- FloorCast uses a frame of its repository’s docs/rush.gif. CineMind shows the frontend’s local dev:demo catalog. The game image shows a terminal transcript captured from the C++14 CLI in src/. Refresh these assets from the respective repositories when UI or functionality changes.
- Design tokens and responsive rules live in `src/style.css`. Update the 1200 × 630 social image in `public/share.jpg` and metadata in `index.html` if branding changes.

## GitHub Pages

In repository Settings → Pages, select GitHub Actions. The Publish portfolio workflow builds and deploys on pushes to main or manual dispatch. The account must support Pages for the repository’s visibility. The workflow derives the project path from the repository name. For a custom domain or a local build after a rename, set SITE_URL to the full published URL including the trailing slash. The build emits the canonical URL, structured data, sitemap and robots file. GitHub Pages serves project files beneath the repository path, so domain-wide robots rules belong at the account site root.
