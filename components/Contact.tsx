"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { PROFILE } from "@/lib/data";
import Reveal from "./Reveal";
import { GitHubIcon, LinkedInIcon, ResearchGateIcon, ScholarIcon } from "./Icons";

const LINKS = [
  { label: "GitHub", href: PROFILE.links.github, sub: "github.com/yukthapriya", Icon: GitHubIcon },
  { label: "LinkedIn", href: PROFILE.links.linkedin, sub: "in/yukthapriya", Icon: LinkedInIcon },
  { label: "Google Scholar", href: PROFILE.links.scholar, sub: "Publications", Icon: ScholarIcon },
  { label: "ResearchGate", href: PROFILE.links.researchgate, sub: "Research profile", Icon: ResearchGateIcon },
];

const GMAIL = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PROFILE.email)}`;

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.open(GMAIL, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <section id="contact" className="section pb-16 md:pb-24" aria-labelledby="contact-title">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow mb-5 flex items-center gap-3">
            <span className="text-slate-500">08</span>
            <span className="h-px w-10 bg-indigo-400/40" />
            Contact
          </p>
          <h2 id="contact-title" className="text-[clamp(2.4rem,7vw,5.6rem)] font-semibold leading-[1.0] tracking-[-0.04em]">
            Let&apos;s build{" "}
            <span className="serif-i bg-gradient-to-r from-indigo-300 via-violet-300 to-violet-300 bg-clip-text text-transparent">
              something meaningful.
            </span>
          </h2>
          <p className="lead mt-8 max-w-2xl text-[17px]">
            Interested in intelligent systems, reliable machine learning, research-driven engineering, and thoughtful software design? I&apos;d be glad to connect.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-14">
          <div className="glass flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between md:p-9">
            <div className="min-w-0">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">Email</p>
              <a
                href={`mailto:${PROFILE.email}`}
                className="mt-2 block break-all text-xl font-medium text-white underline decoration-slate-600 decoration-1 underline-offset-[6px] transition-colors hover:decoration-indigo-300 sm:text-2xl md:text-3xl"
              >
                {PROFILE.email}
              </a>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <a href={GMAIL} target="_blank" rel="noopener noreferrer" className="btn-ghost" style={{ background: "rgba(255,106,58,.35)" }}>
                <Mail size={16} /> Send an email
              </a>
              <button onClick={copy} className="btn-ghost" aria-live="polite">
                {copied ? <Check size={16} /> : <Copy size={16} />}
                {copied ? "Copied" : "Copy address"}
              </button>
            </div>
          </div>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {LINKS.map(({ label, href, sub, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group glass flex items-center justify-between gap-4 p-6 transition-all duration-300 hover:border-indigo-300/50 hover:bg-indigo-500/10"
                >
                  <span className="flex items-center gap-4">
                    <span className="text-indigo-300"><Icon size={22} /></span>
                    <span>
                      <span className="block text-[15px] font-medium text-white">{label}</span>
                      <span className="block text-[12.5px] text-slate-500">{sub}</span>
                    </span>
                  </span>
                  <ArrowUpRight size={18} className="text-slate-500 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-indigo-300" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <footer className="mt-24 flex flex-col justify-between gap-3 border-t hairline pt-8 font-mono text-[11px] tracking-wide text-slate-600 sm:flex-row">
          <p>© {new Date().getFullYear()} Yuktha Priya Masupalli</p>
          <p>Next.js · React Three Fiber · Framer Motion</p>
        </footer>
      </div>
    </section>
  );
}
