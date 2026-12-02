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

## Voice intro
"Hear my intro" uses the browser's built-in voice. To play your own voice instead, record the intro and save it as
`public/intro.mp3`. If that file exists, the site plays it and the orb reacts to the real audio.
