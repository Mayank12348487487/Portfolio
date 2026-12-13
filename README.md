# NEURAL MIRROR — Mayank Joshi Portfolio

> *"Where Human Intelligence Meets Artificial Intelligence."*

Production-ready personal portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Three.js**, **Framer Motion**, and **GSAP**.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production Checks

```bash
npx tsc --noEmit
npm run lint
npm run build
npm run start
```

## Updating Portfolio Content

All content is centralized in `src/data/` so updates require no component rewrites:

- `src/data/profile.ts`: Hero copy, bio, highlight cards, verified impact metrics, education, contact links, and the editable `instagram` URL placeholder.
- `src/data/projects.ts`: Featured case studies (`CRAG-Based Document Q&A`, `Financial Fraud Detection`, `Real-Time Industrial Defect Detection`).
- `src/data/experience.ts`: Internship timeline entries, including a hidden editable template (`visible: false`) for your Data Science Intern entry once verified details are ready.
- `src/data/skills.ts`: Interactive skill categories and tags.
- `src/data/achievements.ts`: Certifications, workshops, and hackathons.
- `public/resume.pdf`: Replace this generated summary PDF anytime with your full formatted resume PDF (keeping the filename `resume.pdf`).

## Deploying to GitHub & Vercel

1. Initialize and push to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Build Neural Mirror portfolio"
   git branch -M main
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```
2. Import the repository in [Vercel](https://vercel.com/new) — Next.js framework preset and `npm run build` are detected automatically.
