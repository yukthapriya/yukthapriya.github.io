"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Play, RotateCcw } from "lucide-react";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

/* ------------------------------------------------------------------ *
 * A toy model of a shared multimodal embedding space.
 * Synthetic 2D points: 12 concepts x 3 modalities. Nothing here is the
 * output of a real model; it only illustrates the idea.
 * ------------------------------------------------------------------ */

const CONCEPTS = [
  "chest X-ray", "street scene", "lecture", "circuit board", "cat", "guitar",
  "ocean waves", "skyline", "handwriting", "thunderstorm", "violin", "engine",
];
const MODS = [
  { name: "Image", color: "#ff8a5b", rgb: "255,138,91" },
  { name: "Text", color: "#f2c14e", rgb: "242,193,78" },
  { name: "Audio", color: "#5fbfa5", rgb: "95,191,165" },
] as const;
const N = CONCEPTS.length;
const SEP_CENTER = [
  [0.2, 0.3],
  [0.8, 0.28],
  [0.5, 0.8],
];
const ALIGN_OFFSET = [
  [-0.012, -0.01],
  [0.012, -0.006],
  [0.0, 0.014],
];
const CONF_THRESHOLD = 0.03;

function rng(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildModel() {
  const r = rng(42);
  // latent concept locations on a jittered grid
  const latent: [number, number][] = [];
  for (let i = 0; i < N; i++) {
    const gx = i % 4;
    const gy = Math.floor(i / 4);
    latent.push([0.14 + gx * 0.24 + (r() - 0.5) * 0.08, 0.16 + gy * 0.34 + (r() - 0.5) * 0.1]);
  }
  // per-modality derangement so the "before" layout does not line up
  const perms = [0, 1, 2].map((m) => {
    const p = Array.from({ length: N }, (_, i) => i);
    for (let k = N - 1; k > 0; k--) {
      const j = Math.floor(r() * (k + 1));
      [p[k], p[j]] = [p[j], p[k]];
    }
    for (let i = 0; i < N; i++) if (p[i] === i) [p[i], p[(i + 1 + m) % N]] = [p[(i + 1 + m) % N], p[i]];
    return p;
  });
  const pts = [];
  for (let m = 0; m < 3; m++) {
    for (let i = 0; i < N; i++) {
      const src = latent[perms[m][i]];
      const sep: [number, number] = [
        SEP_CENTER[m][0] + (src[0] - 0.5) * 0.34,
        SEP_CENTER[m][1] + (src[1] - 0.5) * 0.3,
      ];
      const aligned: [number, number] = [
        latent[i][0] + ALIGN_OFFSET[m][0] + (r() - 0.5) * 0.014,
        latent[i][1] + ALIGN_OFFSET[m][1] + (r() - 0.5) * 0.014,
      ];
      const a = r() * Math.PI * 2;
      pts.push({
        m,
        i,
        sep,
        aligned,
        jit: [Math.cos(a) * (0.4 + r() * 0.6), Math.sin(a) * (0.4 + r() * 0.6)] as [number, number],
        f: 0.3 + r() * 0.7,
        aniso: 0.7 + r() * 0.6,
      });
    }
  }
  return { latent, pts };
}

const ease = (t: number) => t * t * (3 - 2 * t);

type Stats = { recall: number; confident: number; coverage: number; sigma: number };

export default function Lab() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const model = useRef(buildModel());

  // interactive parameters live in refs so the render loop never re-renders React
  const target = useRef(0);
  const current = useRef(0);
  const corr = useRef(0);
  const prob = useRef(false);
  const hover = useRef<number | null>(null);
  const pinned = useRef<number | null>(null);
  const dirty = useRef(true);
  const visible = useRef(false);
  const reduced = useRef(false);
  const played = useRef(false);

  const [train, setTrain] = useState(0);
  const [corrUI, setCorrUI] = useState(0);
  const [probUI, setProbUI] = useState(false);
  const [stats, setStats] = useState<Stats>({ recall: 0, confident: 0, coverage: 0, sigma: 0 });
  const [focus, setFocus] = useState<number | null>(null);

  const positions = useCallback(() => {
    const e = ease(current.current);
    const c = corr.current;
    return model.current.pts.map((p) => {
      let x = p.sep[0] + (p.aligned[0] - p.sep[0]) * e;
      let y = p.sep[1] + (p.aligned[1] - p.sep[1]) * e;
      let sigma = p.m === 0 ? 0.012 + c * 0.075 * p.f : p.m === 2 ? 0.014 + c * 0.012 * p.f : 0.012;
      if (p.m === 0) {
        x += p.jit[0] * c * 0.1 * p.f;
        y += p.jit[1] * c * 0.1 * p.f;
      }
      return { x, y, sigma };
    });
  }, []);

  const computeStats = useCallback((): Stats => {
    const P = positions();
    const imgs = P.slice(0, N);
    const txts = P.slice(N, 2 * N);
    let ok = 0;
    let conf = 0;
    let confOk = 0;
    let sig = 0;
    for (let q = 0; q < N; q++) {
      let best = 0;
      let bd = Infinity;
      for (let k = 0; k < N; k++) {
        const d = (txts[q].x - imgs[k].x) ** 2 + (txts[q].y - imgs[k].y) ** 2;
        if (d < bd) {
          bd = d;
          best = k;
        }
      }
      const right = best === q;
      if (right) ok++;
      if (imgs[best].sigma < CONF_THRESHOLD) {
        conf++;
        if (right) confOk++;
      }
      sig += imgs[q].sigma;
    }
    return { recall: ok / N, confident: conf ? confOk / conf : 0, coverage: conf / N, sigma: sig / N };
  }, [positions]);

  const draw = useCallback(() => {
    const cv = canvasRef.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = cv.clientWidth;
    const H = cv.clientHeight;
    if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) {
      cv.width = Math.round(W * dpr);
      cv.height = Math.round(H * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    const pad = 28;
    const X = (v: number) => pad + v * (W - pad * 2);
    const Y = (v: number) => pad + v * (H - pad * 2);

    // grid
    ctx.strokeStyle = "rgba(240,205,175,0.05)";
    ctx.lineWidth = 1;
    for (let g = 0; g <= 10; g++) {
      ctx.beginPath();
      ctx.moveTo(X(g / 10), pad);
      ctx.lineTo(X(g / 10), H - pad);
      ctx.moveTo(pad, Y(g / 10));
      ctx.lineTo(W - pad, Y(g / 10));
      ctx.stroke();
    }

    const P = positions();
    const act = pinned.current ?? hover.current;

    // pair lines for the active concept
    if (act !== null) {
      const a = P[act];
      const b = P[N + act];
      const c = P[2 * N + act];
      const grad = ctx.createLinearGradient(X(a.x), Y(a.y), X(c.x), Y(c.y));
      grad.addColorStop(0, "rgba(255,138,91,.85)");
      grad.addColorStop(0.5, "rgba(242,193,78,.85)");
      grad.addColorStop(1, "rgba(95,191,165,.85)");
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(X(a.x), Y(a.y));
      ctx.lineTo(X(b.x), Y(b.y));
      ctx.lineTo(X(c.x), Y(c.y));
      ctx.closePath();
      ctx.stroke();
    }

    // uncertainty ellipses
    if (prob.current) {
      model.current.pts.forEach((p, idx) => {
        const q = P[idx];
        const R = 2.2 * q.sigma * (W - pad * 2);
        ctx.beginPath();
        ctx.ellipse(X(q.x), Y(q.y), Math.max(R, 3), Math.max(R * p.aniso, 3), 0, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${MODS[p.m].rgb},0.10)`;
        ctx.fill();
        ctx.strokeStyle = `rgba(${MODS[p.m].rgb},0.4)`;
        ctx.lineWidth = 1;
        ctx.stroke();
      });
    }

    // points
    model.current.pts.forEach((p, idx) => {
      const q = P[idx];
      const px = X(q.x);
      const py = Y(q.y);
      const on = act === p.i;
      const dim = act !== null && !on ? 0.35 : 1;
      ctx.save();
      ctx.globalAlpha = dim;
      ctx.shadowColor = MODS[p.m].color;
      ctx.shadowBlur = on ? 22 : 12;
      ctx.fillStyle = MODS[p.m].color;
      const s = on ? 6.5 : 5;
      ctx.beginPath();
      if (p.m === 0) {
        ctx.roundRect(px - s, py - s, s * 2, s * 2, 2.5);
      } else if (p.m === 1) {
        ctx.arc(px, py, s, 0, Math.PI * 2);
      } else {
        ctx.moveTo(px, py - s * 1.15);
        ctx.lineTo(px + s * 1.05, py + s * 0.85);
        ctx.lineTo(px - s * 1.05, py + s * 0.85);
        ctx.closePath();
      }
      ctx.fill();
      ctx.restore();
    });

    // active concept label
    if (act !== null) {
      const cx = P[act].x + P[N + act].x + P[2 * N + act].x;
      const cy = P[act].y + P[N + act].y + P[2 * N + act].y;
      const lx = X(cx / 3);
      const ly = Y(cy / 3);
      ctx.font = "500 12px var(--font-mono), monospace";
      const label = CONCEPTS[act];
      const tw = ctx.measureText(label).width;
      const bx = Math.min(Math.max(lx - tw / 2 - 8, 6), W - tw - 22);
      const by = Math.max(ly - 44, 6);
      ctx.fillStyle = "rgba(14,10,8,.88)";
      ctx.strokeStyle = "rgba(240,205,175,.3)";
      ctx.beginPath();
      ctx.roundRect(bx, by, tw + 16, 24, 8);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#f3ede3";
      ctx.fillText(label, bx + 8, by + 16);
    }
  }, [positions]);

  // render loop (only while visible; draws only when something changed)
  useEffect(() => {
    reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let last = performance.now();
    let statTimer = 0;
    const loop = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (visible.current) {
        const d = target.current - current.current;
        if (Math.abs(d) > 0.0005) {
          const step = reduced.current ? 1 : Math.sign(d) * Math.min(Math.abs(d), dt * 0.5);
          current.current += step;
          dirty.current = true;
        }
        if (dirty.current) {
          draw();
          dirty.current = false;
          statTimer += 1;
          if (statTimer % 4 === 0 || Math.abs(target.current - current.current) < 0.0005) setStats(computeStats());
        }
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const io = new IntersectionObserver(
      ([e]) => {
        visible.current = e.isIntersecting;
        if (e.isIntersecting) {
          dirty.current = true;
          if (!played.current) {
            played.current = true;
            setTimeout(() => {
              target.current = 1;
              setTrain(100);
            }, 900);
          }
        }
      },
      { threshold: 0.35 }
    );
    if (wrapRef.current) io.observe(wrapRef.current);
    const onResize = () => (dirty.current = true);
    window.addEventListener("resize", onResize);
    setStats(computeStats());
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", onResize);
    };
  }, [draw, computeStats]);

  // keep the progress slider in sync while the animation runs
  useEffect(() => {
    const id = setInterval(() => {
      const v = Math.round(current.current * 100);
      setTrain((t) => (Math.abs(t - v) > 0 && Math.abs(target.current - current.current) > 0.0005 ? v : t));
    }, 80);
    return () => clearInterval(id);
  }, []);

  const pick = (e: React.PointerEvent<HTMLCanvasElement>, pin: boolean) => {
    const cv = canvasRef.current!;
    const rect = cv.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    const pad = 28;
    const P = positions();
    let best: number | null = null;
    let bd = 26 * 26;
    P.forEach((q, idx) => {
      const x = pad + q.x * (rect.width - pad * 2);
      const y = pad + q.y * (rect.height - pad * 2);
      const d = (x - px) ** 2 + (y - py) ** 2;
      if (d < bd) {
        bd = d;
        best = model.current.pts[idx].i;
      }
    });
    if (pin) {
      pinned.current = best !== null && pinned.current === best ? null : best;
      setFocus(pinned.current);
    } else if (hover.current !== best) {
      hover.current = best;
      if (pinned.current === null) setFocus(best);
    }
    dirty.current = true;
  };

  const setTrainTo = (v: number) => {
    target.current = v / 100;
    current.current = v / 100;
    setTrain(v);
    dirty.current = true;
  };
  const replay = () => {
    current.current = 0;
    target.current = 1;
    setTrain(0);
    dirty.current = true;
  };

  return (
    <section id="lab" className="section" aria-labelledby="lab-title">
      <div className="container-x">
        <SectionHead
          index="03"
          eyebrow="Multimodal lab"
          title={
            <span id="lab-title">
              Multimodal, <span className="serif-i text-indigo-200">up close.</span>
            </span>
          }
          sub="A small model of what I work on: text, images and audio mapped into one shared space. Drag the training slider and watch matching items find each other. Then switch to probabilistic embeddings and add occlusion to see uncertainty grow."
        />

        <Reveal>
          <div ref={wrapRef} className="glass overflow-hidden">
            <div className="grid lg:grid-cols-[1fr_320px]">
              <div className="relative border-b hairline lg:border-b-0 lg:border-r">
                <canvas
                  ref={canvasRef}
                  role="img"
                  aria-label="Scatter plot of text, image and audio items. Dragging the training slider moves matching items together."
                  className="block aspect-square w-full touch-pan-y sm:aspect-[16/10]"
                  onPointerMove={(e) => pick(e, false)}
                  onPointerLeave={() => {
                    hover.current = null;
                    if (pinned.current === null) setFocus(null);
                    dirty.current = true;
                  }}
                  onPointerDown={(e) => pick(e, true)}
                />
                <ul className="pointer-events-none absolute left-4 top-4 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] text-slate-300">
                  {MODS.map((m, i) => (
                    <li key={m.name} className="flex items-center gap-1.5">
                      <span
                        className="inline-block h-2.5 w-2.5"
                        style={{
                          background: m.color,
                          borderRadius: i === 1 ? "999px" : i === 0 ? "2px" : "0",
                          clipPath: i === 2 ? "polygon(50% 0, 100% 100%, 0 100%)" : undefined,
                        }}
                      />
                      {m.name}
                    </li>
                  ))}
                </ul>
                <p className="pointer-events-none absolute bottom-3 left-4 right-4 font-mono text-[10.5px] leading-snug text-slate-500">
                  {focus !== null
                    ? `${CONCEPTS[focus]}: one image, one caption, one audio clip`
                    : "Hover or tap a point to see its matching items"}
                </p>
              </div>

              <div className="flex flex-col gap-6 p-6">
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <label htmlFor="lab-train" className="font-mono text-[11px] uppercase tracking-[0.18em] text-slate-400">
                      Contrastive training
                    </label>
                    <button onClick={replay} className="flex items-center gap-1.5 font-mono text-[11px] text-indigo-300 hover:text-white">
                      {train >= 100 ? <RotateCcw size={12} /> : <Play size={12} />} Replay
                    </button>
                  </div>
                  <input
                    id="lab-train"
                    type="range"
                    min={0}
                    max={100}
                    value={train}
                    onChange={(e) => setTrainTo(Number(e.target.value))}
                    className="lab-range w-full"
                    aria-valuetext={`${train} percent aligned`}
                  />
                  <div className="mt-1 flex justify-between font-mono text-[10px] text-slate-500">
                    <span>separate</span>
                    <span>aligned</span>
                  </div>
                </div>

                <div>
                  <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.18em] text-slate-400">Embeddings</p>
                  <div className="grid grid-cols-2 gap-1 rounded-full border hairline p-1" role="group" aria-label="Embedding type">
                    {[
                      { v: false, l: "Point" },
                      { v: true, l: "Probabilistic" },
                    ].map((o) => (
                      <button
                        key={o.l}
                        aria-pressed={probUI === o.v}
                        onClick={() => {
                          prob.current = o.v;
                          setProbUI(o.v);
                          dirty.current = true;
                        }}
                        className={`rounded-full px-3 py-2 text-[13px] transition-colors ${
                          probUI === o.v ? "bg-indigo-500/25 text-white" : "text-slate-400 hover:text-white"
                        }`}
                      >
                        {o.l}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label htmlFor="lab-corr" className="mb-2 block font-mono text-[11px] uppercase tracking-[0.18em] text-slate-400">
                    Image occlusion
                  </label>
                  <input
                    id="lab-corr"
                    type="range"
                    min={0}
                    max={100}
                    value={corrUI}
                    onChange={(e) => {
                      const v = Number(e.target.value);
                      corr.current = v / 100;
                      setCorrUI(v);
                      dirty.current = true;
                    }}
                    className="lab-range w-full"
                    aria-valuetext={`${corrUI} percent`}
                  />
                  <div className="mt-1 flex justify-between font-mono text-[10px] text-slate-500">
                    <span>clean</span>
                    <span>heavily occluded</span>
                  </div>
                </div>

                <dl className="mt-auto grid grid-cols-2 gap-3 border-t hairline pt-5" aria-live="polite">
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-500">Text → image R@1</dt>
                    <dd className="mt-1 text-3xl font-semibold tracking-tight text-white">{Math.round(stats.recall * 100)}%</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-500">Mean σ (image)</dt>
                    <dd className="mt-1 text-3xl font-semibold tracking-tight text-violet-300">{stats.sigma.toFixed(3)}</dd>
                  </div>
                  {probUI && (
                    <div className="col-span-2 rounded-xl border hairline bg-black/20 p-3">
                      <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-500">Confident answers only</dt>
                      <dd className="mt-1 text-[13.5px] leading-snug text-slate-300">
                        <span className="text-lg font-semibold text-cyan-300">{Math.round(stats.confident * 100)}%</span> correct on the{" "}
                        {Math.round(stats.coverage * 100)}% of queries where the match has low σ. The rest would go to review.
                      </dd>
                    </div>
                  )}
                </dl>
              </div>
            </div>
          </div>
          <p className="mt-4 max-w-3xl text-[13px] leading-relaxed text-slate-500">
            This is an illustration: 36 synthetic points in 2D, not output from a real model. Recall@1 is computed live on these points by
            finding each caption&apos;s nearest image. It&apos;s the same idea behind my work on probabilistic vision-language retrieval.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
