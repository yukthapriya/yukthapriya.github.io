"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ABOUT } from "@/lib/data";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const h = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container-x">
        <SectionHead
          index="01"
          eyebrow="About"
          title={
            <span id="about-title">
              A little about <span className="serif-i text-indigo-200">how I build.</span>
            </span>
          }
        />
        <div className="grid gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
          <div className="space-y-6">
            {ABOUT.paragraphs.map((p, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <p className={i === 0 ? "text-xl leading-relaxed text-slate-100 md:text-2xl md:leading-[1.5]" : "lead"}>{p}</p>
              </Reveal>
            ))}
            <Reveal delay={0.3}>
              <div className="grid gap-4 pt-4 sm:grid-cols-2">
                {ABOUT.practice.map((b) => (
                  <div key={b.title} className="glass p-6">
                    <h3 className="eyebrow mb-4">{b.title}</h3>
                    <ul className="space-y-2.5">
                      {b.items.map((it) => (
                        <li key={it} className="flex gap-3 text-[14px] leading-snug text-slate-300">
                          <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-indigo-300" />
                          {it}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <h3 className="eyebrow mb-8">Education</h3>
            <div ref={ref} className="relative pl-8">
              <div className="absolute bottom-1 left-[5px] top-1 w-px bg-slate-700/50" />
              <motion.div
                className="absolute left-[5px] top-1 w-px bg-gradient-to-b from-indigo-300 to-cyan-300"
                style={{ height: reduce ? "100%" : h }}
              />
              {ABOUT.education.map((e) => (
                <div key={e.school} className="group relative pb-12 last:pb-0">
                  <span className="absolute -left-8 top-1.5 grid h-[11px] w-[11px] place-items-center rounded-full border border-indigo-300 bg-[#04050b] transition-all duration-300 group-hover:scale-125 group-hover:bg-indigo-300" />
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-indigo-300/80">{e.period}</p>
                  <h4 className="mt-2 text-lg font-medium text-white">{e.school}</h4>
                  <p className="mt-1 text-slate-400">{e.degree}</p>
                  {e.detail && (
                    <p className="mt-3 inline-block rounded-full border border-indigo-300/25 px-3 py-1 font-mono text-[11px] text-indigo-100">
                      {e.detail}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
