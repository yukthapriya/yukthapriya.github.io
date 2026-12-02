"use client";

import { Component, ReactNode, useEffect, useState } from "react";
import dynamic from "next/dynamic";

const SceneCanvas = dynamic(() => import("./SceneCanvas"), { ssr: false });

function canRenderWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(window.WebGLRenderingContext && (c.getContext("webgl2") || c.getContext("webgl")));
  } catch {
    return false;
  }
}

/** Static constellation shown when WebGL is unavailable or the scene fails. */
function Fallback() {
  const pts = [
    [60, 40], [150, 90], [240, 50], [320, 130], [220, 190], [110, 170], [40, 120], [280, 240], [160, 260], [350, 60],
  ];
  const edges = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 0], [1, 5], [4, 7], [7, 8], [8, 5], [3, 9], [2, 9]];
  return (
    <div className="absolute inset-0 flex items-center justify-center lg:justify-end lg:pr-[8vw] opacity-70">
      <svg viewBox="0 0 400 300" className="w-[min(90vw,620px)]" role="presentation">
        {edges.map(([a, b], i) => (
          <line key={i} x1={pts[a][0]} y1={pts[a][1]} x2={pts[b][0]} y2={pts[b][1]} stroke="#6366f1" strokeOpacity="0.45" />
        ))}
        {pts.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 3.5 : 2.2} fill={i % 2 ? "#22d3ee" : "#8b9cff"} />
        ))}
        <polygon points="200,100 245,125 245,175 200,200 155,175 155,125" fill="none" stroke="#8b9cff" strokeOpacity="0.7" />
        <polygon points="200,125 222,138 222,162 200,175 178,162 178,138" fill="#6366f1" fillOpacity="0.25" stroke="#22d3ee" strokeOpacity="0.8" />
      </svg>
    </div>
  );
}

class Boundary extends Component<{ children: ReactNode; onError: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onError();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export default function Scene() {
  const [mode, setMode] = useState<"pending" | "webgl" | "fallback">("pending");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setMode(canRenderWebGL() ? "webgl" : "fallback");
  }, []);

  // soften the scene as the reader moves into content-heavy sections
  useEffect(() => {
    const el = document.getElementById("scene-layer");
    if (!el) return;
    const onScroll = () => {
      const t = Math.min(1, window.scrollY / (window.innerHeight * 0.9));
      const base = window.innerWidth < 768 ? 0.5 : 1; // keep text legible on small screens
      el.style.opacity = String(base * (1 - t * 0.62));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div id="scene-layer" className="fixed inset-0 z-0 pointer-events-none" aria-hidden="true">
      {mode === "webgl" && (
        <Boundary onError={() => setMode("fallback")}>
          <SceneCanvas onReady={() => setReady(true)} />
        </Boundary>
      )}
      {mode === "fallback" && <Fallback />}
      {(mode === "pending" || (mode === "webgl" && !ready)) && (
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-mono text-[11px] tracking-[0.3em] text-indigo-300/50 uppercase animate-pulse lg:left-[68%]">
          Initializing scene
        </div>
      )}
    </div>
  );
}
