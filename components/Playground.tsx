"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PIPELINES } from "@/lib/data";
import SectionHead from "./SectionHead";
import Reveal from "./Reveal";

export default function Playground() {
  const [pid, setPid] = useState(PIPELINES[0].id);
  const [sel, setSel] = useState(0);
  const pipe = PIPELINES.find((p) => p.id === pid)!;
  const node = pipe.nodes[Math.min(sel, pipe.nodes.length - 1)];

  const choose = (id: string) => {
    setPid(id);
    setSel(0);
  };

  return (
    <section id="systems" className="section" aria-labelledby="systems-title">
      <div className="container-x">
        <SectionHead
          index="06"
          eyebrow="Architecture playground"
          title={
            <span id="systems-title">
              Inside the <span className="serif-i text-cyan-200">systems.</span>
            </span>
          }
          sub="Four pipelines I work with. Pick one, then select any component to see what it does and why it is there."
        />

        <Reveal>
          <div role="tablist" aria-label="Architectures" className="thin-scroll -mx-5 mb-8 flex gap-2 overflow-x-auto px-5 pb-2 md:mx-0 md:px-0">
            {PIPELINES.map((p) => {
              const on = p.id === pid;
              return (
                <button
                  key={p.id}
                  role="tab"
                  aria-selected={on}
                  onClick={() => choose(p.id)}
                  className="shrink-0 rounded-full border px-4 py-2.5 text-[13.5px] transition-all duration-300"
                  style={{
                    borderColor: on ? p.accent : "rgba(148,163,255,.2)",
                    color: on ? "#fff" : "#94a3b8",
                    background: on ? `${p.accent}22` : "transparent",
                  }}
                >
                  {p.label}
                </button>
              );
            })}
          </div>

          <div className="glass overflow-hidden p-5 sm:p-8 md:p-10" role="tabpanel">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em]" style={{ color: pipe.accent }}>
              {pipe.label}
            </p>
            <p className="mt-2 text-slate-400">{pipe.intro}</p>

            <div className="mt-10 flex flex-col lg:flex-row lg:items-stretch">
              {pipe.nodes.map((n, i) => {
                const on = i === sel;
                const last = i === pipe.nodes.length - 1;
                return (
                  <div key={`${pid}-${n.name}`} className="flex flex-col lg:min-w-0 lg:flex-1 lg:flex-row lg:items-center">
                    <button
                      onClick={() => setSel(i)}
                      aria-pressed={on}
                      className="relative w-full rounded-xl border px-4 py-3.5 text-left transition-all duration-300 lg:min-h-[96px] lg:flex-1"
                      style={{
                        borderColor: on ? pipe.accent : "rgba(148,163,255,.18)",
                        background: on ? `${pipe.accent}1c` : "rgba(8,12,28,.6)",
                        boxShadow: on ? `0 0 30px -8px ${pipe.accent}88` : "none",
                      }}
                    >
                      <span className="font-mono text-[10px] tracking-[0.2em] text-slate-500">{String(i + 1).padStart(2, "0")}</span>
                      <span className="mt-1 block text-[14px] font-medium leading-tight text-white">{n.name}</span>
                      <span className="mt-1.5 block font-mono text-[10px] leading-snug text-slate-500">{n.sub}</span>
                    </button>
                    {!last && (
                      <>
                        <div className="relative mx-auto h-7 w-px bg-slate-700/70 lg:mx-0 lg:h-px lg:w-6 lg:shrink-0 xl:w-8">
                          <span
                            className="pf-packet-v lg:hidden"
                            style={{ background: pipe.accent, animationDelay: `${i * 0.35}s`, boxShadow: `0 0 8px ${pipe.accent}` }}
                          />
                          <span
                            className="pf-packet hidden lg:block"
                            style={{ background: pipe.accent, animationDelay: `${i * 0.35}s`, boxShadow: `0 0 8px ${pipe.accent}` }}
                          />
                        </div>
                      </>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-8 min-h-[130px] rounded-xl border hairline bg-black/25 p-5 md:p-7" aria-live="polite">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${pid}-${sel}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em]" style={{ color: pipe.accent }}>
                    {String(sel + 1).padStart(2, "0")} · {node.name}
                  </p>
                  <p className="mt-3 max-w-3xl text-[15px] leading-[1.75] text-slate-300">{node.text}</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
