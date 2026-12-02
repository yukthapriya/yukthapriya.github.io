"use client";

import { ArrowUpRight, Hourglass } from "lucide-react";
import { FORTHCOMING, PUBLICATIONS, RESEARCHGATE, SCHOLAR } from "@/lib/data";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import { ResearchGateIcon, ScholarIcon } from "./Icons";

function Authors({ text }: { text: string }) {
  const parts = text.split(/(Masupalli, Y\.P\.)/);
  return (
    <p className="mt-3 text-[13.5px] leading-relaxed text-slate-400">
      {parts.map((t, i) =>
        t === "Masupalli, Y.P." ? (
          <strong key={i} className="font-semibold text-slate-100">
            {t}
          </strong>
        ) : (
          <span key={i}>{t}</span>
        )
      )}
    </p>
  );
}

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

        <Reveal className="mb-12 flex flex-wrap gap-3">
          <a href={SCHOLAR} target="_blank" rel="noopener noreferrer" className="btn-ghost">
            <ScholarIcon size={16} /> Google Scholar <ArrowUpRight size={15} />
          </a>
          <a href={RESEARCHGATE} target="_blank" rel="noopener noreferrer" className="btn-ghost">
            <ResearchGateIcon size={16} /> ResearchGate <ArrowUpRight size={15} />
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
                    {p.venue && (
                      <p className="font-mono text-[11px] uppercase leading-relaxed tracking-[0.16em] text-indigo-300/90">{p.venue}</p>
                    )}
                    <h3 className="mt-3 text-[1.15rem] font-medium leading-snug text-white md:text-[1.3rem]">{p.title}</h3>
                    {p.authors && <Authors text={p.authors} />}
                    <p className="mt-3 max-w-2xl text-[14.5px] leading-relaxed text-slate-400">{p.focus}</p>
                  </div>
                  <div className="flex flex-wrap gap-2 md:flex-col md:items-stretch">
                    {p.links.map((l) => (
                      <a
                        key={l.href}
                        href={l.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${p.title} — ${l.label}`}
                        className="btn-ghost justify-between whitespace-nowrap"
                      >
                        {l.label}
                        <ArrowUpRight size={15} />
                      </a>
                    ))}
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

            <h4 className="mt-8 font-mono text-[11px] uppercase tracking-[0.2em] text-slate-500">Research artifact</h4>
            <p className="mt-3 max-w-3xl text-[14.5px] leading-relaxed text-slate-300">{FORTHCOMING.artifact.text}</p>
            <ul className="mt-5 flex flex-wrap gap-3">
              <li>
                <a href={FORTHCOMING.artifact.href} target="_blank" rel="noopener noreferrer" className="btn-ghost text-[13px]">
                  Zenodo · DOI {FORTHCOMING.artifact.doi} <ArrowUpRight size={14} />
                </a>
              </li>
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
