# Yuktha Priya Masupalli — Portfolio

Next.js 14 · React · TypeScript · Tailwind · React Three Fiber · Framer Motion

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static export to ./out (deployed to GitHub Pages by .github/workflows/deploy.yml)
```

- `lib/data.ts` — all content (projects, publications, experience, pipelines).
- `components/SceneCanvas.tsx` — the 3D scene (lazy-loaded, with WebGL check and SVG fallback).
- `components/GitHubProvider.tsx` — live GitHub API data.
