"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { EXPERIENCE } from "@/lib/data";
import SectionHead from "./SectionHead";
import Reveal from "./Reveal";

export default function Experience() {
  const [open, setOpen] = useState(0);
  return (
    <section id="experience" className="section" aria-labelledby="exp-title">
      <div className="container-x">
        <SectionHead
          index="05"
          eyebrow="Professional experience"
          title={
            <span id="exp-title">
              Where the work <span className="serif-i text-indigo-200">has happened.</span>
            </span>
          }
        />
        <div className="relative">
          <div className="absolute bottom-3 left-[7px] top-3 w-px bg-gradient-to-b from-indigo-300/70 via-slate-700/60 to-transparent md:left-[197px]" />
          <ol className="space-y-3 md:space-y-5">
            {EXPERIENCE.map((e, i) => {
              const on = open === i;
              return (
                <li key={e.role} className="relative">
                  <Reveal delay={i * 0.06}>
                    <div className="grid gap-x-10 md:grid-cols-[170px_1fr]">
                      <p className="hidden pt-6 text-right font-mono text-[11px] uppercase leading-relaxed tracking-[0.14em] text-slate-500 md:block">
                        {e.period}
                      </p>
                      <div className="relative pl-8 md:pl-10">
                        <span
                          className={`absolute left-0 top-[26px] h-[15px] w-[15px] rounded-full border-2 bg-[#04050b] transition-all duration-300 md:-left-[20px] ${
                            on ? "border-indigo-300 shadow-[0_0_0_5px_rgba(129,140,248,.18)]" : "border-slate-600"
                          }`}
                          style={{ marginLeft: 0 }}
                        />
                        <button
                          onClick={() => setOpen(on ? -1 : i)}
                          aria-expanded={on}
                          className={`w-full rounded-2xl border p-5 text-left transition-all duration-300 md:p-6 ${
                            on ? "glass border-indigo-300/40" : "border-transparent hover:border-slate-700/80 hover:bg-white/[0.02]"
                          }`}
                        >
                          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate-500 md:hidden">{e.period}</p>
                          <h3 className="mt-1 text-xl font-medium text-white md:mt-0">{e.role}</h3>
                          <p className="mt-1 text-slate-400">{e.org}</p>
                          <AnimatePresence initial={false}>
                            {on && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.35 }}
                                className="overflow-hidden"
                              >
                                <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-slate-300">{e.summary}</p>
                                <ul className="mt-5 flex flex-wrap gap-2">
                                  {e.tags.map((t) => (
                                    <li key={t} className="rounded-full border border-indigo-300/25 px-3 py-1 font-mono text-[11px] text-indigo-100">
                                      {t}
                                    </li>
                                  ))}
                                </ul>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </button>
                      </div>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
