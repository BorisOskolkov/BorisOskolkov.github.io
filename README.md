# Boris Oskolkov — ML Researcher Portfolio

Personal portfolio site built with Vite + React + TypeScript + Tailwind CSS, deployed on GitHub Pages.

**Live:** https://borisoskolkov.github.io/

## Local development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

The build output goes to `dist/`.

## CV

The LaTeX source is in `cv/CV_Boris_Oskolkov.tex` and the compiled PDF served at `/cv` is stored at `public/cv.pdf`.

Whenever changes under `cv/` are pushed to `main` (e.g., via Overleaf's GitHub sync), `.github/workflows/deploy.yml` automatically compiles `cv/CV_Boris_Oskolkov.tex`, commits the updated `public/cv.pdf` back to `main`, and deploys it to GitHub Pages.

To compile locally:

```bash
pdflatex -interaction=nonstopmode -output-directory=cv cv/CV_Boris_Oskolkov.tex
cp cv/CV_Boris_Oskolkov.pdf public/cv.pdf
```

## Deploy

Pushes to `main` automatically build and deploy to GitHub Pages via the workflow in `.github/workflows/deploy.yml`.

## Stack

- React 19 + TypeScript
- Vite 7 (build tool)
- Tailwind CSS 4
- Radix UI primitives
- Wouter (client-side routing)
- TanStack Query
