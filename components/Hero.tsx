"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, Volume2 } from "lucide-react";
import { PROFILE } from "@/lib/data";
import { GitHubIcon, LinkedInIcon, ResearchGateIcon, ScholarIcon } from "./Icons";

const CTAS = [
  { href: "#projects", label: "Explore Engineering", n: "01" },
  { href: "#research", label: "Research & Publications", n: "02" },
  { href: "#about", label: "About Me", n: "03" },
];

const SOCIALS = [
  { href: PROFILE.links.github, label: "GitHub", Icon: GitHubIcon },
  { href: PROFILE.links.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
  { href: PROFILE.links.scholar, label: "Google Scholar", Icon: ScholarIcon },
  { href: PROFILE.links.researchgate, label: "ResearchGate", Icon: ResearchGateIcon },
];

export default function Hero() {
  const reduce = useReducedMotion();
  const fade = (d: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.9, delay: d, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section id="top" aria-label="Introduction" className="relative z-10 flex min-h-[100svh] items-center px-5 pb-20 pt-24 md:px-10">
      <div className="mx-auto w-full max-w-[1180px]">
        <div className="max-w-[700px]">
          <motion.p {...fade(0.1)} className="eyebrow mb-4">
            {PROFILE.roles}
          </motion.p>
          <motion.h1
            {...fade(0.2)}
            className="font-mono text-[12px] font-normal tracking-[0.32em] text-slate-300 sm:text-[13px] mb-5"
          >
            YUKTHA PRIYA MASUPALLI
          </motion.h1>
          <motion.p
            {...fade(0.3)}
            className="text-[clamp(2.2rem,4.7vw,4rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-white"
          >
            {PROFILE.headline[0]}
            <br />
            <span className="serif-i bg-gradient-to-r from-indigo-300 via-violet-300 to-violet-300 bg-clip-text text-transparent">
              {PROFILE.headline[1]}
            </span>
          </motion.p>
          <motion.p {...fade(0.45)} className="lead mt-6 max-w-[580px] text-[15.5px] sm:text-[16.5px]">
            {PROFILE.intro}
          </motion.p>

          <motion.ul {...fade(0.55)} className="mt-6 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[11px] uppercase tracking-[0.16em] text-slate-500">
            {["Multimodal AI", "ML Systems", "Computer Vision", "Generative AI", "Distributed Infrastructure"].map((d) => (
              <li key={d} className="flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-indigo-400" />
                {d}
              </li>
            ))}
          </motion.ul>

          <motion.nav {...fade(0.65)} aria-label="Primary sections" className="mt-7 grid gap-3 sm:grid-cols-3">
            {CTAS.map((c) => (
              <a
                key={c.href}
                href={c.href}
                className="group glass flex items-center justify-between gap-3 px-4 py-4 transition-all duration-300 hover:border-indigo-300/60 hover:bg-indigo-500/10"
              >
                <span>
                  <span className="block font-mono text-[10px] tracking-[0.2em] text-slate-500">{c.n}</span>
                  <span className="mt-1 block text-[14px] font-medium text-slate-100">{c.label}</span>
                </span>
                <ArrowDownRight
                  size={18}
                  className="shrink-0 text-indigo-300 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                />
              </a>
            ))}
          </motion.nav>

          <motion.div {...fade(0.75)} className="mt-6 flex flex-wrap items-center gap-3">
            <button
              onClick={() => {
                document.getElementById("talk")?.scrollIntoView({ behavior: "smooth" });
                window.dispatchEvent(new Event("ypm:intro"));
              }}
              className="btn-ghost"
              style={{ background: "rgba(255,106,58,.28)", borderColor: "rgba(255,138,91,.6)" }}
            >
              <Volume2 size={16} /> Hear me introduce myself
            </button>
            <div className="flex items-center gap-2">
            {SOCIALS.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                title={label}
                className="grid h-10 w-10 place-items-center rounded-full border border-slate-600/40 text-slate-300 transition-colors hover:border-indigo-300/70 hover:text-white"
              >
                <Icon size={17} />
              </a>
            ))}
            </div>
          </motion.div>
        </div>
      </div>

      <a
        href="#about"
        aria-label="Go to About"
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 sm:flex"
      >
        <span className="relative block h-10 w-px overflow-hidden bg-slate-700/60">
          <span className="absolute inset-x-0 top-0 h-full bg-gradient-to-b from-transparent via-indigo-300 to-transparent [animation:scrollCue_2.2s_ease-in-out_infinite]" />
        </span>
      </a>
    </section>
  );
}
