"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { PROFILE, PROJECTS, Project } from "@/lib/data";
import { useGitHub } from "./GitHubProvider";
import { VISUALS } from "./ProjectVisuals";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import { GitHubIcon } from "./Icons";

function MetricBars({ p }: { p: Project }) {
  if (p.id === "caliber") {
    const rows = [
      { label: "ECE ↓", ours: 0.0437, base: 0.1669 },
      { label: "AURC ↓", ours: 0.155, base: 0.288 },
    ];
    return (
      <div className="mt-6 space-y-4">
        {rows.map((r) => (
          <div key={r.label}>
            <div className="mb-1.5 flex justify-between font-mono text-[11px] tracking-wide text-slate-400">
              <span>{r.label}</span>
              <span>
                <span style={{ color: p.accent }}>{r.ours}</span> vs {r.base} baseline
              </span>
            </div>
            <div className="relative h-1.5 rounded-full bg-slate-800">
              <div className="absolute inset-y-0 left-0 rounded-full bg-slate-600" style={{ width: `${(r.base / 0.3) * 100}%` }} />
              <div className="absolute inset-y-0 left-0 rounded-full" style={{ width: `${(r.ours / 0.3) * 100}%`, background: p.accent }} />
            </div>
          </div>
        ))}
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-500">Lower is better</p>
      </div>
    );
  }
  if (p.metrics) {
    return (
      <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
        {p.metrics.map((m) => (
          <div key={m.label}>
            <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">{m.label}</dt>
            <dd className="mt-1 text-2xl font-semibold tracking-tight" style={{ color: p.accent }}>
              {m.value}
            </dd>
          </div>
        ))}
      </dl>
    );
  }
  return null;
}

function ProjectPanel({ p, i }: { p: Project; i: number }) {
  const [open, setOpen] = useState(false);
  const { repos } = useGitHub();
  const Visual = VISUALS[p.id];
  const repoUrl = p.repo ? `${PROFILE.links.github}/${p.repo}` : null;
  const live = p.repo ? repos.find((r) => r.name === p.repo) : undefined;
  const repoHref = repoUrl ?? PROFILE.links.github;
  const repoLabel = p.repo ? "View repository" : "GitHub profile";
  const flip = i % 2 === 1;
  const panelId = `details-${p.id}`;

  return (
    <Reveal>
      <article
        className="glass relative overflow-hidden"
        style={{ boxShadow: `0 0 0 1px ${p.accent}14, 0 40px 120px -60px ${p.accent}55` }}
        aria-labelledby={`proj-${p.id}`}
      >
        <div className="grid lg:grid-cols-2">
          <div
            className={`relative min-h-[260px] border-b hairline p-3 sm:p-6 lg:min-h-[420px] lg:border-b-0 ${
              flip ? "lg:order-2 lg:border-l" : "lg:border-r"
            }`}
            style={{ background: `radial-gradient(80% 90% at 50% 40%, ${p.accent}1f, transparent 70%)` }}
          >
            <span
              className="absolute left-5 top-4 font-mono text-[11px] tracking-[0.22em]"
              style={{ color: p.accent }}
            >
              PROJECT {p.n}
            </span>
            <div className="mt-4 flex h-full items-center">
              <Visual c={p.accent} />
            </div>
          </div>

          <div className="p-6 sm:p-9 lg:p-11">
            <h3 id={`proj-${p.id}`} className="text-3xl font-semibold tracking-tight text-white sm:text-[2.1rem]">
              {p.name}
            </h3>
            <p className="serif-i mt-1 text-xl" style={{ color: p.accent }}>
              {p.tagline}
            </p>
            <p className="lead mt-5 text-[15px]">{p.description}</p>
            <ul className="mt-6 grid gap-x-6 gap-y-2 sm:grid-cols-2">
              {p.features.map((f) => (
                <li key={f} className="flex gap-2.5 text-[13.5px] text-slate-300">
                  <span className="mt-[9px] h-px w-3 shrink-0" style={{ background: p.accent }} />
                  {f}
                </li>
              ))}
            </ul>
            <MetricBars p={p} />
            <div className="mt-7 flex flex-wrap gap-x-4 gap-y-1.5 font-mono text-[11.5px] text-slate-400">
              {p.tech.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                onClick={() => setOpen((o) => !o)}
                aria-expanded={open}
                aria-controls={panelId}
                className="btn-ghost"
              >
                {open ? "Hide details" : "Project details"}
                <ChevronDown size={16} className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
              </button>
              <a href={repoHref} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                <GitHubIcon size={16} />
                {repoLabel}
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        </div>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              id={panelId}
              role="region"
              aria-label={`${p.name} details`}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="grid gap-x-12 gap-y-8 border-t hairline p-6 sm:p-9 lg:grid-cols-2 lg:p-11">
                <Detail title="Problem" accent={p.accent}>{p.details.problem}</Detail>
                <Detail title="Architecture" accent={p.accent}>{p.details.architecture}</Detail>
                <Detail title="Engineering decisions" accent={p.accent}>
                  <ul className="space-y-3">
                    {p.details.decisions.map((d) => (
                      <li key={d} className="flex gap-3">
                        <span className="mt-[10px] h-1 w-1 shrink-0 rounded-full" style={{ background: p.accent }} />
                        {d}
                      </li>
                    ))}
                  </ul>
                </Detail>
                <div className="space-y-8">
                  <Detail title="Implementation" accent={p.accent}>{p.details.implementation}</Detail>
                  <Detail title="Evaluation" accent={p.accent}>{p.details.evaluation}</Detail>
                </div>
                <Detail title="Technologies" accent={p.accent}>
                  <div className="flex flex-wrap gap-2">
                    {p.tech.map((t) => (
                      <span key={t} className="rounded-full border px-3 py-1 font-mono text-[11.5px] text-slate-200" style={{ borderColor: `${p.accent}55` }}>
                        {t}
                      </span>
                    ))}
                  </div>
                </Detail>
                <Detail title="GitHub repository" accent={p.accent}>
                  {repoUrl ? (
                    <span className="block space-y-2">
                      <a href={repoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-slate-100 underline decoration-slate-600 underline-offset-4 hover:decoration-white">
                        {repoUrl.replace("https://", "")} <ArrowUpRight size={14} />
                      </a>
                      {live && (
                        <span className="block font-mono text-[11.5px] text-slate-500">
                          {live.language ?? "—"} · {live.stargazers_count} {live.stargazers_count === 1 ? "star" : "stars"}
                        </span>
                      )}
                    </span>
                  ) : (
                    <span>
                      No public repository for this project is listed on my{" "}
                      <a href={PROFILE.links.github} target="_blank" rel="noopener noreferrer" className="text-slate-100 underline decoration-slate-600 underline-offset-4 hover:decoration-white">
                        GitHub profile
                      </a>{" "}
                      yet.
                    </span>
                  )}
                </Detail>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </article>
    </Reveal>
  );
}

function Detail({ title, accent, children }: { title: string; accent: string; children: React.ReactNode }) {
  return (
    <div>
      <h4 className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em]" style={{ color: accent }}>
        {title}
      </h4>
      <div className="text-[14.5px] leading-[1.75] text-slate-300">{children}</div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="container-x">
        <SectionHead
          index="03"
          eyebrow="Featured engineering"
          title={
            <span id="projects-title">
              Systems I&apos;ve built, <span className="serif-i text-indigo-200">end to end.</span>
            </span>
          }
          sub="Five projects across ML reliability, multimodal learning, research tooling, perception, and AI security. Open any project for the problem, architecture and decisions behind it."
        />
        <div className="space-y-8 md:space-y-12">
          {PROJECTS.map((p, i) => (
            <ProjectPanel key={p.id} p={p} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
