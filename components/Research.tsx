"use client";

import { ArrowUpRight, Hourglass } from "lucide-react";
import { FORTHCOMING, PUBLICATIONS, SCHOLAR, SCHOLAR_METRICS } from "@/lib/data";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import { ScholarIcon } from "./Icons";

export default function Research() {
  return (
    <section id="research" className="section" aria-labelledby="research-title">
      <div className="container-x">
        <SectionHead
          index="04"
          eyebrow="Research & publications"
          title={
            <span id="research-title">
              Researching <span className="serif-i text-violet-200">reliable and trustworthy</span> AI.
            </span>
          }
          sub="Exploring uncertainty, multimodal representation learning, robustness, and machine learning reliability."
        />

        <Reveal className="mb-14 grid gap-px overflow-hidden rounded-2xl border hairline bg-[rgba(148,163,255,0.14)] sm:grid-cols-[repeat(3,1fr)_1.4fr]">
          {SCHOLAR_METRICS.map((m) => (
            <div key={m.label} className="bg-[#070a18] px-6 py-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">{m.label}</p>
              <p className="mt-2 text-4xl font-semibold tracking-tight text-white">{m.value}</p>
            </div>
          ))}
          <a
            href={SCHOLAR}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between gap-4 bg-[#0b1022] px-6 py-6 transition-colors hover:bg-indigo-500/10"
          >
            <span>
              <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-indigo-300">
                <ScholarIcon size={14} /> Google Scholar
              </span>
              <span className="mt-2 block text-[13px] text-slate-400">Metrics as listed on my public profile</span>
            </span>
            <ArrowUpRight className="shrink-0 text-indigo-300 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </Reveal>

        <ol className="relative space-y-5">
          {PUBLICATIONS.map((p, i) => (
            <li key={p.title}>
              <Reveal delay={i * 0.05}>
                <article className="group glass grid gap-5 p-6 transition-colors duration-300 hover:border-indigo-300/40 md:grid-cols-[110px_1fr_auto] md:items-start md:gap-8 md:p-8">
                  <div>
                    <p className="text-4xl font-semibold tracking-tight text-slate-100 md:text-5xl">{p.year}</p>
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-indigo-300/90">{p.venue}</p>
                    <h3 className="mt-3 text-[1.15rem] font-medium leading-snug text-white md:text-[1.3rem]">{p.title}</h3>
                    <p className="mt-3 max-w-2xl text-[14.5px] leading-relaxed text-slate-400">{p.focus}</p>
                  </div>
                  <div className="flex flex-wrap gap-2 md:flex-col md:items-stretch">
                    <a
                      href={p.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${p.title} — ${p.linkLabel}`}
                      className="btn-ghost justify-between whitespace-nowrap"
                    >
                      {p.linkLabel}
                      <ArrowUpRight size={15} />
                    </a>
                    {p.code && (
                      <a
                        href={p.code.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${p.title} — code on GitHub`}
                        className="btn-ghost justify-between whitespace-nowrap"
                      >
                        {p.code.label}
                        <ArrowUpRight size={15} />
                      </a>
                    )}
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal className="mt-14">
          <article
            className="relative overflow-hidden rounded-[18px] border border-dashed border-cyan-300/30 p-6 md:p-10"
            style={{ background: "linear-gradient(135deg, rgba(34,211,238,.07), rgba(99,102,241,.05) 60%, transparent)" }}
            aria-labelledby="forthcoming-title"
          >
            <p className="eyebrow flex items-center gap-2" style={{ color: "#67e8f9" }}>
              <Hourglass size={14} /> Forthcoming
            </p>
            <p className="mt-4 font-mono text-[12px] uppercase tracking-[0.14em] text-cyan-200/80">{FORTHCOMING.venue}</p>
            <h3 id="forthcoming-title" className="mt-3 max-w-3xl text-xl font-medium leading-snug text-white md:text-[1.6rem]">
              {FORTHCOMING.title}
            </h3>
            <h4 className="mt-8 font-mono text-[11px] uppercase tracking-[0.2em] text-slate-500">Research focus</h4>
            <ul className="mt-4 flex flex-wrap gap-2">
              {FORTHCOMING.focus.map((f) => (
                <li key={f} className="rounded-full border border-cyan-300/25 px-3.5 py-1.5 text-[13px] text-slate-200">
                  {f}
                </li>
              ))}
            </ul>
            <h4 className="mt-8 font-mono text-[11px] uppercase tracking-[0.2em] text-slate-500">Related code</h4>
            <ul className="mt-4 flex flex-wrap gap-3">
              {FORTHCOMING.code.map((c) => (
                <li key={c.href}>
                  <a href={c.href} target="_blank" rel="noopener noreferrer" className="btn-ghost text-[13px]">
                    {c.label} <ArrowUpRight size={14} />
                  </a>
                </li>
              ))}
            </ul>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
