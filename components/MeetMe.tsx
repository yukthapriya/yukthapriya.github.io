"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, Mic, Send, Square, Volume2, VolumeX } from "lucide-react";
import { answer, INTRO, Reply, SUGGESTIONS } from "@/lib/answers";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

type Mode = "idle" | "speaking" | "listening";
type SR = any; // Web Speech API recognition (not in lib.dom for all browsers)

const EMBER = "255,106,58";
const GOLD = "242,193,78";
const SAGE = "95,191,165";

declare global {
  interface Window {
    __ypmLevel?: number;
  }
}

export default function MeetMe() {
  const [mode, setMode] = useState<Mode>("idle");
  const [question, setQuestion] = useState<string | null>(null);
  const [reply, setReply] = useState<Reply | null>(null);
  const [shown, setShown] = useState("");
  const [voiceOn, setVoiceOn] = useState(true);
  const [text, setText] = useState("");
  const [used, setUsed] = useState({ voiceOut: false, voiceIn: false, text: false });
  const [canSpeak, setCanSpeak] = useState(false);
  const [canListen, setCanListen] = useState(false);
  const [note, setNote] = useState("");

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const modeRef = useRef<Mode>("idle");
  const level = useRef(0);
  const pulse = useRef(0);
  const recRef = useRef<SR>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const timer = useRef<number | null>(null);
  const voiceOnRef = useRef(true);
  voiceOnRef.current = voiceOn;
  modeRef.current = mode;

  useEffect(() => {
    setCanSpeak("speechSynthesis" in window);
    setCanListen(!!((window as any).SpeechRecognition || (window as any).webkitSpeechRecognition));
    return () => {
      window.speechSynthesis?.cancel();
      recRef.current?.abort?.();
      audioRef.current?.pause();
      window.__ypmLevel = 0;
    };
  }, []);

  const clearTimer = () => {
    if (timer.current) window.clearInterval(timer.current);
    timer.current = null;
  };

  const typeOut = useCallback((full: string, cps = 15) => {
    clearTimer();
    let i = 0;
    setShown("");
    timer.current = window.setInterval(() => {
      i += 2;
      setShown(full.slice(0, i));
      if (i >= full.length) clearTimer();
    }, 1000 / (cps / 2));
  }, []);

  const stop = useCallback(() => {
    window.speechSynthesis?.cancel();
    recRef.current?.abort?.();
    audioRef.current?.pause();
    clearTimer();
    setMode("idle");
    setShown((s) => s);
  }, []);

  const pickVoice = () => {
    const v = window.speechSynthesis.getVoices().filter((x) => /^en/i.test(x.lang));
    return (
      v.find((x) => /(samantha|ava|allison|jenny|aria|zira|karen|serena|google us english|google uk english female)/i.test(x.name)) ||
      v.find((x) => /^en-(us|gb)/i.test(x.lang)) ||
      v[0]
    );
  };

  /** Speak a reply. Uses /intro.mp3 for the intro if a recording exists, otherwise the browser voice. */
  const say = useCallback(
    async (r: Reply, isIntro = false) => {
      setReply(r);
      stop();
      if (!voiceOnRef.current || !("speechSynthesis" in window)) {
        setShown(r.text);
        return;
      }
      setUsed((u) => ({ ...u, voiceOut: true }));

      if (isIntro) {
        try {
          const head = await fetch("/intro.mp3", { method: "HEAD" });
          if (head.ok && (head.headers.get("content-type") || "").includes("audio")) {
            const a = new Audio("/intro.mp3");
            audioRef.current = a;
            const Ctx = window.AudioContext || (window as any).webkitAudioContext;
            const ctx = new Ctx();
            const src = ctx.createMediaElementSource(a);
            const an = ctx.createAnalyser();
            an.fftSize = 128;
            src.connect(an);
            an.connect(ctx.destination);
            analyserRef.current = an;
            a.onplay = () => setMode("speaking");
            a.onended = a.onpause = () => {
              analyserRef.current = null;
              setMode("idle");
              clearTimer();
              setShown(r.text);
            };
            typeOut(r.text, 14);
            await a.play();
            return;
          }
        } catch {
          analyserRef.current = null;
        }
      }

      const u = new SpeechSynthesisUtterance(r.text);
      const voice = pickVoice();
      if (voice) u.voice = voice;
      u.rate = 1;
      let gotBoundary = false;
      let started = false;
      // some browsers have no usable voice and never fire events: fall back to plain text
      window.setTimeout(() => {
        if (!started) {
          window.speechSynthesis.cancel();
          setShown(r.text);
          setMode("idle");
        }
      }, 1800);
      u.onstart = () => {
        started = true;
        setMode("speaking");
        setShown("");
        window.setTimeout(() => {
          if (!gotBoundary && modeRef.current === "speaking") typeOut(r.text, 15);
        }, 700);
      };
      u.onboundary = (e) => {
        gotBoundary = true;
        clearTimer();
        pulse.current = 1;
        const end = r.text.indexOf(" ", e.charIndex);
        setShown(r.text.slice(0, end < 0 ? r.text.length : end));
      };
      u.onend = u.onerror = () => {
        clearTimer();
        setShown(r.text);
        setMode("idle");
      };
      window.speechSynthesis.speak(u);
    },
    [stop, typeOut]
  );

  const ask = useCallback(
    (q: string, via: "text" | "voice" | "chip") => {
      const clean = q.trim();
      if (!clean) return;
      setQuestion(clean);
      setNote("");
      setUsed((u) => ({ ...u, text: u.text || via !== "voice", voiceIn: u.voiceIn || via === "voice" }));
      const r = /^introduce yourself$/i.test(clean) ? INTRO : answer(clean);
      void say(r, r === INTRO);
    },
    [say]
  );

  const listen = () => {
    const SRc = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SRc) return;
    stop();
    const rec: SR = new SRc();
    rec.lang = "en-US";
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    rec.onstart = () => setMode("listening");
    rec.onresult = (e: any) => ask(e.results[0][0].transcript, "voice");
    rec.onerror = (e: any) => {
      setMode("idle");
      setNote(e.error === "not-allowed" ? "Microphone access was blocked. You can type instead." : "I didn't catch that. Try again or type it.");
    };
    rec.onend = () => setMode((m) => (m === "listening" ? "idle" : m));
    recRef.current = rec;
    try {
      rec.start();
    } catch {
      setMode("idle");
    }
  };

  // let the hero button start the intro (runs inside the user's click, which browsers require)
  useEffect(() => {
    const h = () => ask("Introduce yourself", "chip");
    window.addEventListener("ypm:intro", h);
    return () => window.removeEventListener("ypm:intro", h);
  }, [ask]);

  /* ---------- the orb ---------- */
  useEffect(() => {
    const c = canvasRef.current!;
    const ctx = c.getContext("2d")!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let t = 0;
    const freq = new Uint8Array(64);

    const resize = () => {
      const r = c.getBoundingClientRect();
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      c.width = r.width * dpr;
      c.height = r.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(c);

    const draw = () => {
      const w = c.clientWidth;
      const h = c.clientHeight;
      const cx = w / 2;
      const cy = h / 2;
      const base = Math.min(w, h) * 0.2;
      t += 0.016;
      const m = modeRef.current;

      let target = 0.06 + Math.sin(t * 1.2) * 0.03; // breathing
      if (m === "speaking") {
        if (analyserRef.current) {
          analyserRef.current.getByteFrequencyData(freq);
          let s = 0;
          for (let i = 0; i < 32; i++) s += freq[i];
          target = Math.min(1, s / 32 / 160);
        } else {
          pulse.current *= 0.93;
          target = 0.22 + pulse.current * 0.7;
        }
      } else if (m === "listening") target = 0.18 + Math.abs(Math.sin(t * 3)) * 0.15;
      level.current += (target - level.current) * 0.18;
      if (reduced) level.current = m === "idle" ? 0.08 : 0.3;
      window.__ypmLevel = m === "speaking" ? level.current : 0;
      const L = level.current;

      ctx.clearRect(0, 0, w, h);
      const hue = m === "listening" ? SAGE : EMBER;

      // glow
      const g = ctx.createRadialGradient(cx, cy, base * 0.4, cx, cy, base * (3.2 + L * 1.5));
      g.addColorStop(0, `rgba(${hue},${0.32 + L * 0.35})`);
      g.addColorStop(0.5, `rgba(${hue},0.06)`);
      g.addColorStop(1, `rgba(${hue},0)`);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      // radial spectrum
      const N = 72;
      for (let i = 0; i < N; i++) {
        const a = (i / N) * Math.PI * 2 + t * 0.15;
        const n = Math.sin(i * 1.7 + t * 4) * 0.5 + Math.sin(i * 0.6 - t * 2.3) * 0.5;
        const len = base * (0.18 + (0.28 + 0.9 * L) * (0.5 + 0.5 * n));
        const r0 = base * 1.35;
        ctx.strokeStyle = `rgba(${i % 3 === 0 ? GOLD : hue},${0.35 + L * 0.5})`;
        ctx.lineWidth = 2;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
        ctx.lineTo(cx + Math.cos(a) * (r0 + len), cy + Math.sin(a) * (r0 + len));
        ctx.stroke();
      }

      // rings
      for (let k = 0; k < 3; k++) {
        ctx.strokeStyle = `rgba(240,205,175,${0.1 - k * 0.025})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(cx, cy, base * (1.15 + k * 0.28) * (1 + L * 0.05), 0, Math.PI * 2);
        ctx.stroke();
      }

      // core
      const R = base * (0.9 + L * 0.22);
      const core = ctx.createRadialGradient(cx - R * 0.3, cy - R * 0.35, R * 0.1, cx, cy, R);
      core.addColorStop(0, `rgba(255,236,190,0.98)`);
      core.addColorStop(0.45, `rgba(${GOLD},0.92)`);
      core.addColorStop(1, `rgba(${hue},0.9)`);
      ctx.fillStyle = core;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fill();

      // orbiting nodes
      for (let i = 0; i < 3; i++) {
        const a = t * (0.5 + i * 0.2) + i * 2.1;
        const rr = base * (1.9 + i * 0.35);
        ctx.fillStyle = `rgba(${SAGE},0.95)`;
        ctx.beginPath();
        ctx.arc(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * 0.55, 3 + i, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.__ypmLevel = 0;
    };
  }, []);

  const goTo = (id?: string) => id && document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  const status = mode === "speaking" ? "Speaking" : mode === "listening" ? "Listening" : "Ready";

  const chips = [
    { k: "voiceIn", label: "Voice in" },
    { k: "text", label: "Text" },
    { k: "voiceOut", label: "Voice out" },
    { k: "visual", label: "Visual" },
  ] as const;

  return (
    <section id="talk" className="section" aria-labelledby="talk-title">
      <div className="container-x">
        <SectionHead
          index="◦"
          eyebrow="Multimodal intro"
          title={
            <span id="talk-title">
              Meet me, <span className="serif-i text-violet-300">out loud.</span>
            </span>
          }
          sub="Hear me introduce myself, or ask a question by voice or text. The answers are written from what's on this site and everything runs in your browser."
        />

        <Reveal>
          <div className="relative rounded-[24px] p-px" style={{ background: "conic-gradient(from 210deg, rgba(255,106,58,.55), rgba(242,193,78,.15), rgba(95,191,165,.4), rgba(255,106,58,.1), rgba(255,106,58,.55))" }}>
            <div className="glass grid overflow-hidden rounded-[23px] lg:grid-cols-[0.95fr_1.05fr]" style={{ background: "linear-gradient(180deg, rgba(26,19,15,.92), rgba(14,10,8,.94))" }}>
              {/* orb */}
              <div className="relative border-b hairline lg:border-b-0 lg:border-r">
                <canvas ref={canvasRef} className="h-[280px] w-full sm:h-[360px] lg:h-full lg:min-h-[480px]" aria-hidden="true" />
                <div className="absolute left-5 top-5 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400">
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ background: mode === "idle" ? "#7d756a" : mode === "listening" ? "#5fbfa5" : "#ff8a5b", boxShadow: mode === "idle" ? "none" : "0 0 10px currentColor" }}
                  />
                  {status}
                </div>
                <div className="flex flex-wrap items-center justify-center gap-3 px-5 pb-6 lg:absolute lg:inset-x-0 lg:bottom-5 lg:pb-0">
                  {canSpeak ? (
                    mode === "speaking" ? (
                      <button onClick={stop} className="btn-ghost" aria-label="Stop">
                        <Square size={14} /> Stop
                      </button>
                    ) : (
                      <button onClick={() => ask("Introduce yourself", "chip")} className="btn-ghost" style={{ background: "rgba(255,106,58,.32)", borderColor: "rgba(255,138,91,.7)" }}>
                        <Volume2 size={16} /> Hear my intro
                      </button>
                    )
                  ) : null}
                  {canListen && (
                    <button onClick={mode === "listening" ? stop : listen} className="btn-ghost" aria-pressed={mode === "listening"}>
                      <Mic size={16} /> {mode === "listening" ? "Listening…" : "Ask by voice"}
                    </button>
                  )}
                  {canSpeak && (
                    <button onClick={() => { if (voiceOn) stop(); setVoiceOn((v) => !v); }} className="btn-ghost" aria-pressed={voiceOn} aria-label={voiceOn ? "Mute voice replies" : "Turn on voice replies"}>
                      {voiceOn ? <Volume2 size={16} /> : <VolumeX size={16} />}
                    </button>
                  )}
                </div>
              </div>

              {/* console */}
              <div className="flex flex-col p-6 sm:p-9">
                <ul className="mb-6 flex flex-wrap gap-2" aria-label="Modalities used">
                  {chips.map((c) => {
                    const on = c.k === "visual" ? !!reply : used[c.k];
                    return (
                      <li
                        key={c.k}
                        className="rounded-full border px-3 py-1 font-mono text-[10.5px] uppercase tracking-[0.16em] transition-colors duration-300"
                        style={{
                          borderColor: on ? "rgba(255,138,91,.7)" : "rgba(240,205,175,.16)",
                          color: on ? "#ffb08f" : "#7d756a",
                          background: on ? "rgba(255,106,58,.12)" : "transparent",
                        }}
                      >
                        {c.label}
                      </li>
                    );
                  })}
                </ul>

                <div className="min-h-[200px] flex-1" aria-live="polite">
                  {question && (
                    <p className="mb-4 text-[14px] text-slate-400">
                      <span className="mr-2 font-mono text-[10.5px] uppercase tracking-[0.18em] text-slate-500">You</span>
                      {question}
                    </p>
                  )}
                  {reply ? (
                    <div>
                      <p className="mb-2 font-mono text-[10.5px] uppercase tracking-[0.18em] text-indigo-300">Yuktha</p>
                      <p className="text-[1.15rem] leading-[1.6] text-slate-100 sm:text-[1.3rem]">
                        {shown}
                        {mode === "speaking" && <span className="ml-0.5 inline-block h-[1.1em] w-[2px] translate-y-1 bg-indigo-300 align-baseline" />}
                      </p>
                      {reply.section && shown.length >= reply.text.length - 1 && (
                        <button onClick={() => goTo(reply.section)} className="btn-ghost mt-6">
                          {reply.label ?? "Take me there"} <ArrowRight size={15} />
                        </button>
                      )}
                    </div>
                  ) : (
                    <p className="text-[1.05rem] leading-relaxed text-slate-400">
                      Press <span className="text-slate-100">Hear my intro</span>, tap a question below, or type your own. I can talk about my projects, research, experience, skills and how to reach me.
                    </p>
                  )}
                  {note && <p className="mt-4 text-[13px] text-indigo-200">{note}</p>}
                  {!canSpeak && !canListen && (
                    <p className="mt-4 text-[13px] text-slate-500">This browser doesn't support speech, so replies are text only.</p>
                  )}
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    ask(text, "text");
                    setText("");
                  }}
                  className="mt-6 flex items-center gap-2 rounded-full border px-4 py-1.5 transition-colors focus-within:border-indigo-300/70"
                  style={{ borderColor: "rgba(240,205,175,.2)", background: "rgba(0,0,0,.25)" }}
                >
                  <label htmlFor="ask" className="sr-only">Ask me something</label>
                  <input
                    id="ask"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Ask about my work…"
                    className="min-w-0 flex-1 bg-transparent py-2.5 text-[14.5px] text-slate-100 outline-none placeholder:text-slate-500"
                    autoComplete="off"
                  />
                  <button type="submit" aria-label="Send" className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-indigo-500/90 text-black transition-transform hover:scale-105">
                    <Send size={15} />
                  </button>
                </form>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {SUGGESTIONS.map((s) => (
                    <li key={s}>
                      <button onClick={() => ask(s, "chip")} className="rounded-full border px-3.5 py-1.5 text-[12.5px] text-slate-300 transition-colors hover:border-indigo-300/60 hover:text-white" style={{ borderColor: "rgba(240,205,175,.18)" }}>
                        {s}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
