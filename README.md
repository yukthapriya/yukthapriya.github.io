# Yuktha Priya Masupalli — Portfolio

Next.js 14 · React · TypeScript · Tailwind · React Three Fiber · Framer Motion · Lucide

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

Deploy to Vercel with zero config (`vercel` or import the repo).

## Where things live
- `lib/data.ts` — all content (projects, publications, experience, pipelines). Edit text here.
- `components/SceneCanvas.tsx` — the 3D scene (lazy-loaded; WebGL check + error boundary + SVG fallback in `Scene.tsx`).
- `components/GitHubProvider.tsx` — live GitHub API fetch (cached in sessionStorage for 10 min).

## Content notes
- Publication links: MedProbCLIP links to arXiv; the other papers link to the Google Scholar profile
  (no DOIs/URLs were invented). Swap in direct links in `PUBLICATIONS` when available.
- JagCoach has no public repo on the profile, so it links to the GitHub profile.
- Scholar metrics (11 / 2 / 0) are static values from the brief — update `SCHOLAR_METRICS` as they change.
