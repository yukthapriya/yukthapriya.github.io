"use client";

import { createContext, ReactNode, useContext, useEffect, useState } from "react";
import { PROFILE } from "@/lib/data";

export type Repo = {
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  pushed_at: string;
  fork: boolean;
};

type State = {
  status: "loading" | "ready" | "error";
  repos: Repo[];
  publicRepos: number | null;
};

const Ctx = createContext<State>({ status: "loading", repos: [], publicRepos: null });
export const useGitHub = () => useContext(Ctx);

const CACHE_KEY = "gh-yukthapriya-v1";

export default function GitHubProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<State>({ status: "loading", repos: [], publicRepos: null });

  useEffect(() => {
    let cancelled = false;
    try {
      const raw = sessionStorage.getItem(CACHE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as { t: number; repos: Repo[]; publicRepos: number | null };
        if (Date.now() - parsed.t < 10 * 60 * 1000) {
          setState({ status: "ready", repos: parsed.repos, publicRepos: parsed.publicRepos });
          return;
        }
      }
    } catch {}

    const ctrl = new AbortController();
    const base = `https://api.github.com/users/${PROFILE.githubUser}`;
    Promise.all([
      fetch(`${base}/repos?per_page=100&sort=pushed`, { signal: ctrl.signal }).then((r) => {
        if (!r.ok) throw new Error(String(r.status));
        return r.json() as Promise<Repo[]>;
      }),
      fetch(base, { signal: ctrl.signal })
        .then((r) => (r.ok ? r.json() : null))
        .catch(() => null),
    ])
      .then(([repos, user]) => {
        if (cancelled) return;
        const clean = repos.map((r) => ({
          name: r.name,
          html_url: r.html_url,
          description: r.description,
          language: r.language,
          stargazers_count: r.stargazers_count,
          pushed_at: r.pushed_at,
          fork: r.fork,
        }));
        const publicRepos = user && typeof user.public_repos === "number" ? user.public_repos : clean.length;
        setState({ status: "ready", repos: clean, publicRepos });
        try {
          sessionStorage.setItem(CACHE_KEY, JSON.stringify({ t: Date.now(), repos: clean, publicRepos }));
        } catch {}
      })
      .catch(() => {
        if (!cancelled) setState({ status: "error", repos: [], publicRepos: null });
      });
    return () => {
      cancelled = true;
      ctrl.abort();
    };
  }, []);

  return <Ctx.Provider value={state}>{children}</Ctx.Provider>;
}
