# CV Builder

A browser-based CV/resume builder with live editing, three print-ready templates, and PDF export. Built with React + Vite.

## Features

- Live preview while you type
- Three templates: **Classic**, **Modern**, **Sidebar**
- Sections: About, Education, Work, Organizational Experience, Certifications, Skills, Projects, Other
- Reorder and enable/disable sections
- Autosaves to `localStorage`
- Import/Export CV as JSON
- Download PDF via the browser print dialog (print-friendly layout, no header/footer URLs)

## Getting started

```bash
npm install
npm run dev        # start dev server
npm run test       # run tests
npm run build      # production build to dist/
```

## Deploy

Pushing to `master` triggers a GitHub Actions workflow (`.github/workflows/deploy.yml`) that builds and deploys the app to GitHub Pages at `https://<user>.github.io/cv-builder/`.
