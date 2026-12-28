# rithwik-shivnani-site

Personal website. Astro, static output.

```sh
npm install
npm run dev      # http://localhost:4321
npm run check    # types
npm run build    # writes dist/
```

- Home: `src/pages/index.astro` holds all of its text, CSS and script. It does not read the files below.
- Work, Research, Writing and CV: one Markdown file per entry in `src/content/`. The fields are described in `src/content.config.ts`. The CV reads the same files.
- Shared layout and CSS: `src/layouts/Layout.astro` and `src/styles/global.css`.
- CV PDF: replace `public/rithwik-shivnani-cv.pdf`.
- RSS: pieces in `src/content/writing` with a full date.

## Deploying

`.github/workflows/deploy.yml` builds and publishes on every push to `main`. In the repository settings, set Pages, Source to "GitHub Actions". The site address is read from those settings.
