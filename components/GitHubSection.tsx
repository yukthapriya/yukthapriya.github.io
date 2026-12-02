"use client";

import { ArrowUpRight, RefreshCw, Star } from "lucide-react";
import { PROFILE, SELECTED_REPOS } from "@/lib/data";
import { Repo, useGitHub } from "./GitHubProvider";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import { GitHubIcon } from "./Icons";

const LANG: Record<string, string> = {
  Python: "#3572A5", TypeScript: "#3178c6", JavaScript: "#f1e05a", "C++": "#f34b7d", Rust: "#dea584",
  Jupyter: "#DA5B0B", "Jupyter Notebook": "#DA5B0B", HTML: "#e34c26", CSS: "#563d7c", Shell: "#89e051", C: "#555555", Java: "#b07219",
};

function ago(iso: string) {
  const d = (Date.now() - new Date(iso).getTime()) / 86400000;
  if (d < 1) return "today";
  if (d < 2) return "yesterday";
  if (d < 30) return `${Math.floor(d)} days ago`;
  if (d < 365) return `${Math.floor(d / 30)} mo ago`;
  return `${Math.floor(d / 365)} yr ago`;
}

function RepoCard({ r }: { r: Repo }) {
  return (
    <a
      href={r.html_url}
      target="_blank"
      rel="noopener noreferrer"
      className="group glass flex h-full flex-col p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-indigo-300/50"
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="break-all font-mono text-[15px] text-white">{r.name}</h3>
        <ArrowUpRight size={16} className="shrink-0 text-slate-500 transition-colors group-hover:text-indigo-300" />
      </div>
      <p className="mt-3 flex-1 text-[13.5px] leading-relaxed text-slate-400">
        {r.description ?? "No description provided on GitHub."}
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-1 font-mono text-[11.5px] text-slate-400">
        {r.language && (
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full" style={{ background: LANG[r.language] ?? "#818cf8" }} />
            {r.language}
          </span>
        )}
        <span className="flex items-center gap-1">
          <Star size={12} /> {r.stargazers_count}
        </span>
        <span>Updated {ago(r.pushed_at)}</span>
      </div>
    </a>
  );
}

export default function GitHubSection() {
  const { status, repos, publicRepos } = useGitHub();
  const shown = SELECTED_REPOS.map((n) => repos.find((r) => r.name === n)).filter((r): r is Repo => !!r);

  return (
    <section id="github" className="section" aria-labelledby="gh-title">
      <div className="container-x">
        <SectionHead
          index="07"
          eyebrow="Open source"
          title={
            <span id="gh-title">
              On <span className="serif-i text-indigo-200">GitHub.</span>
            </span>
          }
          sub="A selection of public repositories. Descriptions, languages, stars and activity are pulled live from GitHub's public API."
        />

        <Reveal>
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <a href={PROFILE.links.github} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              <GitHubIcon size={16} /> github.com/{PROFILE.githubUser} <ArrowUpRight size={15} />
            </a>
            {status === "ready" && publicRepos !== null && (
              <p className="font-mono text-[12px] text-slate-500">
                {publicRepos} public {publicRepos === 1 ? "repository" : "repositories"}
              </p>
            )}
          </div>

          {status === "loading" && (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true" aria-label="Loading repositories">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="glass h-[170px] animate-pulse p-6">
                  <div className="h-4 w-1/2 rounded bg-slate-700/50" />
                  <div className="mt-5 h-3 w-5/6 rounded bg-slate-800" />
                  <div className="mt-2 h-3 w-2/3 rounded bg-slate-800" />
                </div>
              ))}
            </div>
          )}

          {status === "error" && (
            <div className="glass flex flex-col items-start gap-4 p-8">
              <p className="text-slate-300">
                GitHub&apos;s API couldn&apos;t be reached right now, which can happen when the rate limit is reached.
              </p>
              <ul className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-[12.5px]">
                {SELECTED_REPOS.map((n) => (
                  <li key={n}>
                    <a href={`${PROFILE.links.github}/${n}`} target="_blank" rel="noopener noreferrer" className="text-indigo-200 underline decoration-slate-600 underline-offset-4 hover:decoration-white">
                      {n}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-3">
                <a href={PROFILE.links.github} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                  Open the profile <ArrowUpRight size={15} />
                </a>
                <button onClick={() => window.location.reload()} className="btn-ghost">
                  <RefreshCw size={14} /> Try again
                </button>
              </div>
            </div>
          )}

          {status === "ready" && shown.length === 0 && (
            <div className="glass p-8 text-slate-400">The selected repositories couldn&apos;t be found on the profile right now.</div>
          )}

          {status === "ready" && shown.length > 0 && (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {shown.map((r) => (
                <RepoCard key={r.name} r={r} />
              ))}
            </div>
          )}
          {status === "ready" && (
            <p className="mt-6 text-right">
              <a href={`${PROFILE.links.github}?tab=repositories`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-[13.5px] text-indigo-200 underline decoration-slate-600 underline-offset-4 hover:decoration-white">
                All repositories <ArrowUpRight size={14} />
              </a>
            </p>
          )}
        </Reveal>
      </div>
    </section>
  );
}
