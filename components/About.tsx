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
          <div>
            <Reveal>
              <p className="text-xl leading-relaxed text-slate-100 md:text-2xl md:leading-[1.5]">{ABOUT.lead}</p>
            </Reveal>
            <Reveal delay={0.1}>
              <h3 className="eyebrow mb-2 mt-12">{ABOUT.workTitle}</h3>
              <ul className="divide-y divide-[rgba(240,205,175,0.14)]">
                {ABOUT.work.map((w) => (
                  <li key={w.title} className="grid gap-1 py-5 sm:grid-cols-[190px_1fr] sm:gap-6">
                    <h4 className="text-[15px] font-medium text-white">{w.title}</h4>
                    <p className="text-[14.5px] leading-relaxed text-slate-400">{w.text}</p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <h3 className="eyebrow mb-8">Education</h3>
            <div ref={ref} className="relative pl-8">
              <div className="absolute bottom-1 left-[5px] top-1 w-px bg-slate-700/50" />
              <motion.div
                className="absolute left-[5px] top-1 w-px bg-gradient-to-b from-indigo-300 to-violet-300"
                style={{ height: reduce ? "100%" : h }}
              />
              {ABOUT.education.map((e) => (
                <div key={e.school} className="group relative pb-12 last:pb-0">
                  <span className="absolute -left-8 top-1.5 grid h-[11px] w-[11px] place-items-center rounded-full border border-indigo-300 bg-[#0b0908] transition-all duration-300 group-hover:scale-125 group-hover:bg-indigo-300" />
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
