# Developer Portfolio

A modern, responsive personal portfolio built with React and Vite.

## Live site

The site is deployed to GitHub Pages at https://atenydior44-tech.github.io/atenydior/.
Pushes to `main` automatically build and deploy the latest version.

## Features

- Premium dark visual design
- Responsive navigation and layouts
- Hero, about, skills, projects, experience, and contact sections
- Smooth anchor navigation
- Production-ready Vite build

## Run locally

```powershell
npm.cmd install
npm.cmd run dev
```

Open the URL shown by Vite, normally `http://localhost:5173`.

## Customize

Update placeholder identity, links, project details, skills, and experience in `src/App.jsx`. Update the visual theme in `src/styles.css`.

## Manage posts and projects

The site reads published posts and projects from Sanity. The Sanity project uses the public `production` dataset; only publish content intended to appear publicly.

- Run the editor locally with `npm run cms:dev`.
- Deploy the editor with `npm run cms:deploy` after signing in to Sanity.
- Website content is read-only from the browser; no Sanity write token is included in the public site.

The editor schema is in `studio/schemaTypes`. If Sanity asks for CORS access, allow `https://atenydior44-tech.github.io` without credentials.
