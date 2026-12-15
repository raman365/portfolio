# Portfolio

Raman Oraha's portfolio site, built with [React](https://react.dev/), [Vite](https://vite.dev/), and [Tailwind CSS](https://tailwindcss.com/).

## Available Scripts

In the project directory, you can run:

### `npm run dev`

Runs the app in development mode with Vite.\
Open the printed `http://localhost:5173/portfolio/` URL to view it in your browser.\
The page hot-reloads as you make changes.

(`npm start` is kept as an alias for `npm run dev`.)

### `npm run build`

Builds the app for production to the `build/` folder, minified and with hashed
filenames. The site is served from the `/portfolio/` base path (configured in
`vite.config.js`) to match GitHub Pages.

### `npm run preview`

Serves the production build locally so you can verify it before deploying.

## Updating content

Most content lives in `src/data/`, so you rarely need to touch the components:

| File | What it holds |
| ---- | ------------- |
| `src/data/projects.js` | Project cards (in display order), the Slotwise case study and the "Client websites" list |
| `src/data/experience.js` | Work history and education |
| `src/data/skills.jsx` | Skills, grouped as on the CV |
| `src/data/site.js` | Nav links, email, phone, LinkedIn, GitHub and the CV link |

Hero and About copy are in `src/components/Hero.jsx` and `src/components/About.jsx`.

- **Project status:** set `status` on a project (for example `"Demo"` or `"In progress"`) to show a badge. Remove it to hide the badge.
- **Case study:** add a `caseStudy` object to a project (see Slotwise for the shape) and it appears under the cards.
- **Thumbnails:** put an 800x500 WebP in `public/projects/` and point `src` at it with `localImg("name")`.
- **CV:** put the file at `public/cv.pdf`. The "Download CV" button in the hero appears automatically on the next build (restart `npm run dev` locally).

## Deployment

Deployment is automatic. Every push to `main` triggers the
[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) GitHub Actions
workflow, which builds the site with Vite and publishes it to GitHub Pages at
https://raman365.github.io/portfolio. No manual deploy step is needed.

## Learn More

- [Vite documentation](https://vite.dev/guide/)
- [React documentation](https://react.dev/)
- [Tailwind CSS documentation](https://tailwindcss.com/docs)
