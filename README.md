# AWT. — Portfolio

Personal portfolio for Abdoulaye Wade Touré. Next.js, TypeScript and CSS, exported as a static website for GitHub Pages.

## Local development

Node.js 22+ is required.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

```bash
npm test
npm run lint
npm run typecheck
npm run build
```

The static output is in `out/`. Commit the generated `package-lock.json` after the first successful install and change the workflow install step to `npm ci`.

## Content

- `src/data/projects.ts`: project catalogue and categories.
- `src/data/profile.ts`: email, LinkedIn, CV and Formspree endpoint.
- `src/app/about/page.tsx`: experience, education and skills.
- `src/components/FinancialDetails.tsx`: example case study. Other eight detail pages have deliberately incomplete content; replace the overview with verified case studies.
- `public/images/`: original assets. See the asset manifest.
- `public/documents/cv.pdf`: add your CV before publishing.

The contact form sends nothing until a public Formspree endpoint is configured. Do not put secret keys in the frontend. The default content is English; French translations are not yet implemented.

## Deployment

Create a public GitHub repository named `abd-29.github.io` and select **Settings → Pages → Source → GitHub Actions**. Then run:

```bash
git remote add origin https://github.com/abd-29/abd-29.github.io.git
git push -u origin main
```

The workflow checks lint, types and tests, builds the static site and deploys it to https://abd-29.github.io/. No backend is required. The repository assumes deployment at the domain root.

## Validation

The four catalogue unit tests passed locally. npm registry access was unavailable in the creation environment, so dependencies, lockfile, Next.js build, ESLint, full type checking and browser tests could not be verified. Run the checks above before publishing. The Git author email is a placeholder noreply address; set your verified GitHub noreply address for future commits.
