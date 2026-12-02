"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { DOMAINS } from "@/lib/data";
import SectionHead from "./SectionHead";
import Reveal from "./Reveal";

const W = 560;
const H = 520;
const CX = W / 2;
const CY = H / 2;

export default function Domains() {
  const [activeId, setActiveId] = useState(DOMAINS[0].id);
  const [hoverId, setHoverId] = useState<string | null>(null);
  const active = DOMAINS.find((d) => d.id === activeId)!;
  const focus = hoverId ?? activeId;

  const nodes = useMemo(
    () =>
      DOMAINS.map((d, i) => {
        const a = -Math.PI / 2 + (i / DOMAINS.length) * Math.PI * 2;
        return { ...d, x: CX + Math.cos(a) * 190, y: CY + Math.sin(a) * 180 };
      }),
    []
  );
  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));
  const edges = useMemo(() => {
    const seen = new Set<string>();
    const out: [string, string][] = [];
    DOMAINS.forEach((d) =>
      d.links.forEach((l) => {
        const k = [d.id, l].sort().join("|");
        if (!seen.has(k)) {
          seen.add(k);
          out.push([d.id, l]);
        }
      })
    );
    return out;
  }, []);

  const onKey = (e: React.KeyboardEvent, i: number) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      setActiveId(DOMAINS[(i + 1) % DOMAINS.length].id);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      setActiveId(DOMAINS[(i - 1 + DOMAINS.length) % DOMAINS.length].id);
    }
  };

  return (
    <section id="domains" className="section" aria-labelledby="domains-title">
      <div className="container-x">
        <SectionHead
          index="02"
          eyebrow="Engineering & research domains"
          title={
            <span id="domains-title">
              Five areas, <span className="serif-i text-indigo-200">one connected practice.</span>
            </span>
          }
          sub="Select a domain to explore it. The lines show where the disciplines depend on each other in the work I do."
        />

        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <Reveal>
            <div className="glass relative mx-auto aspect-[560/520] w-full max-w-[600px] overflow-hidden">
              <svg viewBox={`0 0 ${W} ${H}`} className="h-full w-full" role="group" aria-label="Domain graph">
                <defs>
                  <radialGradient id="cg">
                    <stop offset="0" stopColor="#6366f1" stopOpacity=".5" />
                    <stop offset="1" stopColor="#6366f1" stopOpacity="0" />
                  </radialGradient>
                </defs>
                {[70, 130, 190].map((r) => (
                  <circle key={r} cx={CX} cy={CY} r={r} fill="none" stroke="rgba(148,163,255,.08)" strokeDasharray="2 6" />
                ))}
                <circle cx={CX} cy={CY} r="70" fill="url(#cg)" />
                {nodes.map((n) => (
                  <line
                    key={`s-${n.id}`}
                    x1={CX}
                    y1={CY}
                    x2={n.x}
                    y2={n.y}
                    stroke={n.accent}
                    strokeOpacity={focus === n.id ? 0.55 : 0.12}
                    style={{ transition: "stroke-opacity .3s" }}
                  />
                ))}
                {edges.map(([a, b]) => {
                  const A = byId[a];
                  const B = byId[b];
                  const hot = focus === a || focus === b;
                  return (
                    <line
                      key={`${a}-${b}`}
                      x1={A.x}
                      y1={A.y}
                      x2={B.x}
                      y2={B.y}
                      stroke={hot ? "#a5b4fc" : "#6366f1"}
                      strokeOpacity={hot ? 0.7 : 0.2}
                      className={hot ? "dash-flow" : ""}
                      style={{ transition: "stroke-opacity .3s" }}
                    />
                  );
                })}

                <g>
                  <polygon
                    points={`${CX},${CY - 22} ${CX + 19},${CY - 11} ${CX + 19},${CY + 11} ${CX},${CY + 22} ${CX - 19},${CY + 11} ${CX - 19},${CY - 11}`}
                    fill="rgba(99,102,241,.25)"
                    stroke="#a5b4fc"
                  />
                  <text x={CX} y={CY + 44} textAnchor="middle" fill="#64748b" fontSize="9" letterSpacing="3" fontFamily="var(--font-mono)">
                    SYSTEMS
                  </text>
                </g>

                {nodes.map((n, i) => {
                  const on = activeId === n.id;
                  return (
                    <g
                      key={n.id}
                      transform={`translate(${n.x} ${n.y})`}
                      role="button"
                      tabIndex={0}
                      aria-pressed={on}
                      aria-label={n.label}
                      style={{ cursor: "pointer", outline: "none" }}
                      onClick={() => setActiveId(n.id)}
                      onMouseEnter={() => setHoverId(n.id)}
                      onMouseLeave={() => setHoverId(null)}
                      onFocus={() => setHoverId(n.id)}
                      onBlur={() => setHoverId(null)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setActiveId(n.id);
                        } else onKey(e, i);
                      }}
                    >
                      {on && (
                        <circle r="26" fill="none" stroke={n.accent} strokeOpacity=".5" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "pulseRing 2.2s ease-out infinite" }} />
                      )}
                      <circle r="34" fill="transparent" />
                      <circle r={on ? 15 : 11} fill="#080c1c" stroke={n.accent} strokeWidth={on ? 2 : 1.2} style={{ transition: "all .3s" }} />
                      <circle r={on ? 6 : 3.5} fill={n.accent} style={{ transition: "all .3s" }} />
                      <text
                        y={n.y > CY ? 36 : -26}
                        textAnchor="middle"
                        fill={on || hoverId === n.id ? "#fff" : "#94a3b8"}
                        fontSize="13"
                        fontWeight="500"
                        style={{ transition: "fill .3s" }}
                      >
                        {n.short}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </Reveal>

          <div>
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35 }}
                aria-live="polite"
              >
                <p className="eyebrow" style={{ color: active.accent }}>
                  {String(DOMAINS.findIndex((d) => d.id === active.id) + 1).padStart(2, "0")} / 05
                </p>
                <h3 className="mt-3 text-3xl font-semibold tracking-tight text-white">{active.label}</h3>
                <p className="lead mt-3 max-w-md">{active.blurb}</p>
                <ul className="mt-8 grid grid-cols-1 gap-x-8 sm:grid-cols-2">
                  {active.items.map((it, i) => (
                    <motion.li
                      key={it}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.03 * i, duration: 0.3 }}
                      className="flex items-center gap-3 border-b hairline py-3 text-[14.5px] text-slate-200"
                    >
                      <span className="h-1.5 w-1.5 rounded-full" style={{ background: active.accent }} />
                      {it}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
