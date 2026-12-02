// Five distinct, hand-built illustrations. Pure SVG + CSS animation (no assets, no JS cost).
const mono = "var(--font-mono)";

export function CaliberVisual({ c }: { c: string }) {
  // reliability diagram (bars vs. diagonal) + drift trace with a shifted region
  const bars = [0.08, 0.17, 0.3, 0.4, 0.52, 0.63, 0.72, 0.85, 0.93];
  return (
    <svg viewBox="0 0 480 320" className="h-full w-full" role="img" aria-label="Reliability diagram and drift trace">
      <g transform="translate(26 34)">
        <text fontFamily={mono} fontSize="9" fill="#64748b" letterSpacing="2">RELIABILITY</text>
        <rect y="14" width="170" height="170" fill="none" stroke="rgba(148,163,255,.15)" />
        {bars.map((b, i) => (
          <rect key={i} x={6 + i * 18} y={184 - b * 168} width="12" height={b * 168} fill={c} fillOpacity=".5" />
        ))}
        <line x1="0" y1="184" x2="170" y2="14" stroke="#e2e8f0" strokeOpacity=".6" strokeDasharray="3 4" />
      </g>
      <g transform="translate(236 34)">
        <text fontFamily={mono} fontSize="9" fill="#64748b" letterSpacing="2">DRIFT</text>
        <rect x="130" y="14" width="88" height="86" fill={c} fillOpacity=".12" />
        <line x1="130" y1="14" x2="130" y2="100" stroke={c} strokeDasharray="2 3" />
        <path className="draw-line" d="M0 74 L16 70 L32 76 L48 68 L64 72 L80 66 L96 70 L112 64 L128 62 L144 44 L160 36 L176 30 L192 22 L218 18" fill="none" stroke={c} strokeWidth="2" />
        <text x="134" y="112" fontFamily={mono} fontSize="8" fill={c}>SHIFT DETECTED</text>
      </g>
      <g transform="translate(236 168)">
        <text fontFamily={mono} fontSize="9" fill="#64748b" letterSpacing="2">REVIEW QUEUE</text>
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(0 ${16 + i * 28})`}>
            <rect width="218" height="22" rx="4" fill="rgba(129,140,248,.08)" stroke="rgba(129,140,248,.25)" />
            <circle cx="12" cy="11" r="3" fill={c} />
            <rect x="24" y="8" width={90 - i * 14} height="6" rx="3" fill="#475569" />
            <rect x="176" y="6" width="34" height="10" rx="5" fill="none" stroke={c} strokeOpacity=".6" />
          </g>
        ))}
      </g>
      <g transform="translate(26 232)">
        <text fontFamily={mono} fontSize="9" fill="#64748b" letterSpacing="2">ABSTAIN BELOW τ</text>
        <path d="M0 52 C 40 50, 80 40, 120 24 S 170 4, 176 2" fill="none" stroke={c} strokeWidth="1.6" />
        <path d="M0 52 C 40 52, 90 50, 130 40 S 170 22, 176 18" fill="none" stroke="#64748b" strokeDasharray="3 3" />
      </g>
    </svg>
  );
}

export function JagCoachVisual({ c }: { c: string }) {
  const bars = Array.from({ length: 38 }, (_, i) => 10 + Math.abs(Math.sin(i * 0.7) * 30 + Math.cos(i * 1.9) * 14));
  return (
    <svg viewBox="0 0 480 320" className="h-full w-full" role="img" aria-label="Audio, video and text tracks feeding a retrieval step">
      <text x="26" y="34" fontFamily={mono} fontSize="9" fill="#64748b" letterSpacing="2">AUDIO · WHISPER</text>
      <g transform="translate(26 44)">
        {bars.map((h, i) => (
          <rect key={i} className="wave-bar" x={i * 11.5} y={30 - h / 2} width="5" height={h} rx="2.5" fill={c} fillOpacity=".75" style={{ animationDelay: `${(i % 9) * 0.12}s` }} />
        ))}
      </g>
      <text x="26" y="124" fontFamily={mono} fontSize="9" fill="#64748b" letterSpacing="2">VIDEO · FRAMES</text>
      <g transform="translate(26 134)">
        {Array.from({ length: 7 }, (_, i) => (
          <g key={i} transform={`translate(${i * 62} 0)`}>
            <rect width="54" height="36" rx="4" fill="rgba(34,211,238,.06)" stroke={c} strokeOpacity=".35" />
            <path d={`M6 ${28 - (i % 3) * 4} L20 ${14 + (i % 2) * 6} L32 ${24 - (i % 3) * 3} L48 ${10 + (i % 4) * 3}`} fill="none" stroke={c} strokeOpacity=".6" />
          </g>
        ))}
      </g>
      <text x="26" y="196" fontFamily={mono} fontSize="9" fill="#64748b" letterSpacing="2">TEXT · TRANSCRIPT</text>
      <g transform="translate(26 206)" fontFamily={mono} fontSize="10" fill="#94a3b8">
        {[0, 1, 2].map((r) => (
          <g key={r} transform={`translate(0 ${r * 18})`}>
            {[0, 1, 2, 3, 4, 5].map((k) => (
              <rect key={k} x={k * 58} y="0" width={40 + ((k * 7 + r * 11) % 14)} height="9" rx="4.5" fill={k === 2 && r === 1 ? c : "#334155"} fillOpacity={k === 2 && r === 1 ? 0.9 : 0.8} />
            ))}
          </g>
        ))}
      </g>
      <g transform="translate(396 94)">
        <circle r="30" fill="rgba(34,211,238,.08)" stroke={c} strokeOpacity=".5" />
        <circle r="30" fill="none" stroke={c} style={{ transformBox: "fill-box", transformOrigin: "center", animation: "pulseRing 2.4s ease-out infinite" }} />
        <text textAnchor="middle" y="4" fontFamily={mono} fontSize="9" fill={c} letterSpacing="1.5">RAG</text>
      </g>
      <path className="dash-flow" d="M340 52 H366 M340 150 H366 M340 220 H378 V122" fill="none" stroke={c} strokeOpacity=".6" />
      <path className="dash-flow" d="M396 124 V176" fill="none" stroke={c} strokeOpacity=".6" />
      <rect x="352" y="176" width="88" height="50" rx="8" fill="rgba(34,211,238,.06)" stroke={c} strokeOpacity=".45" />
      <text x="396" y="205" textAnchor="middle" fontFamily={mono} fontSize="9" fill="#cbd5e1" letterSpacing="1.5">FEEDBACK</text>
    </svg>
  );
}

export function AriaVisual({ c }: { c: string }) {
  const n = [
    [240, 150, 16], [130, 90, 9], [350, 80, 9], [90, 210, 8], [380, 210, 10], [220, 260, 9], [300, 40, 6], [160, 30, 6],
  ] as const;
  const e = [[0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [1, 7], [2, 6], [1, 3], [4, 5], [2, 4]];
  return (
    <svg viewBox="0 0 480 320" className="h-full w-full" role="img" aria-label="Citation graph around a central paper">
      {e.map(([a, b], i) => (
        <line key={i} className="dash-flow" x1={n[a][0]} y1={n[a][1]} x2={n[b][0]} y2={n[b][1]} stroke={c} strokeOpacity=".45" />
      ))}
      {n.map(([x, y, r], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <rect x={-r * 0.8} y={-r} width={r * 1.6} height={r * 2} rx="2" fill="#0b1022" stroke={c} strokeOpacity={i === 0 ? 1 : 0.6} />
          {[-0.4, 0, 0.4].map((o) => (
            <line key={o} x1={-r * 0.5} x2={r * 0.5} y1={r * o} y2={r * o} stroke={c} strokeOpacity=".5" />
          ))}
        </g>
      ))}
      <g transform="translate(26 270)" fontFamily={mono} fontSize="9" fill="#94a3b8">
        <rect width="190" height="30" rx="6" fill="rgba(167,139,250,.08)" stroke="rgba(167,139,250,.3)" />
        <text x="12" y="19">answer <tspan fill={c}>[1]</tspan> <tspan fill={c}>[3]</tspan> — cited</text>
      </g>
      <text x="26" y="34" fontFamily={mono} fontSize="9" fill="#64748b" letterSpacing="2">ARXIV · PDF · CITATIONS</text>
    </svg>
  );
}

export function TrackerVisual({ c }: { c: string }) {
  const tracks = [
    { id: 3, x: 60, y: 150, w: 70, h: 100, d: "0s", a: "drift1" },
    { id: 7, x: 210, y: 80, w: 60, h: 90, d: "-3s", a: "drift2" },
    { id: 12, x: 330, y: 170, w: 80, h: 70, d: "-6s", a: "drift3" },
  ];
  return (
    <svg viewBox="0 0 480 320" className="h-full w-full" role="img" aria-label="Tracked bounding boxes with persistent identities">
      <defs>
        <pattern id="tg" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M24 0H0V24" fill="none" stroke="rgba(148,163,255,.07)" />
        </pattern>
      </defs>
      <rect x="20" y="20" width="440" height="280" rx="10" fill="url(#tg)" stroke="rgba(148,163,255,.2)" />
      <path d="M20 270 L170 230 L300 250 L460 215" fill="none" stroke="rgba(148,163,255,.12)" />
      {tracks.map((t) => (
        <g key={t.id} style={{ animation: `${t.a} 9s ease-in-out infinite`, animationDelay: t.d }}>
          <path d={`M${t.x - 30} ${t.y + t.h + 14} C ${t.x - 14} ${t.y + t.h + 4}, ${t.x - 8} ${t.y + t.h}, ${t.x} ${t.y + t.h - 4}`} fill="none" stroke={c} strokeOpacity=".5" strokeDasharray="3 3" />
          <rect x={t.x} y={t.y} width={t.w} height={t.h} fill={c} fillOpacity=".06" stroke={c} strokeWidth="1.4" />
          <rect x={t.x} y={t.y - 16} width="38" height="16" fill={c} />
          <text x={t.x + 6} y={t.y - 4.5} fontFamily={mono} fontSize="10" fill="#04050b" fontWeight="700">ID {t.id}</text>
          <circle cx={t.x + t.w / 2} cy={t.y + t.h / 2} r="2.5" fill="#fbbf24" />
          <rect x={t.x + 4} y={t.y + 4} width={t.w - 8} height={t.h - 8} fill="none" stroke="#fbbf24" strokeOpacity=".5" strokeDasharray="2 3" />
        </g>
      ))}
      <g fontFamily={mono} fontSize="9" fill="#94a3b8" transform="translate(34 40)">
        <text>YOLOv8 → ONNX → KALMAN → HUNGARIAN</text>
      </g>
    </svg>
  );
}

export function SecurityVisual({ c }: { c: string }) {
  const layers = ["VALIDATE", "DETECT", "GUARDRAIL", "MODEL", "VERIFY"];
  return (
    <svg viewBox="0 0 480 320" className="h-full w-full" role="img" aria-label="Layered defenses blocking a malicious input">
      {layers.map((l, i) => (
        <g key={l} transform={`translate(${60 + i * 80} 70)`}>
          <rect width="14" height="180" rx="3" fill={i === 3 ? "rgba(148,163,255,.15)" : "rgba(251,113,133,.1)"} stroke={i === 3 ? "#818cf8" : c} strokeOpacity=".7" />
          <text transform="translate(26 92) rotate(90)" fontFamily={mono} fontSize="9" fill="#94a3b8" letterSpacing="2">{l}</text>
        </g>
      ))}
      <line x1="20" y1="160" x2="460" y2="160" stroke="rgba(148,163,255,.25)" strokeDasharray="2 4" />
      <circle r="5" cy="160" fill="#e2e8f0">
        <animate attributeName="cx" values="20;380;380" keyTimes="0;0.85;1" dur="4s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="1;1;0" keyTimes="0;0.9;1" dur="4s" repeatCount="indefinite" />
      </circle>
      <circle r="5" cy="130" fill={c}>
        <animate attributeName="cx" values="20;144;144" keyTimes="0;0.5;1" dur="4s" repeatCount="indefinite" begin="1s" />
        <animate attributeName="opacity" values="1;1;0" keyTimes="0;0.55;0.6" dur="4s" repeatCount="indefinite" begin="1s" />
      </circle>
      <g transform="translate(120 100)" fontFamily={mono} fontSize="9" fill={c}>
        <text>✕ blocked</text>
      </g>
      <text x="26" y="40" fontFamily={mono} fontSize="9" fill="#64748b" letterSpacing="2">DEFENSE IN DEPTH</text>
    </svg>
  );
}

export function InterviewFlowVisual({ c }: { c: string }) {
  const lines = [[0, 120], [1, 80], [1, 150], [2, 100], [0, 60], [1, 130], [2, 90]];
  return (
    <svg viewBox="0 0 480 320" className="h-full w-full" role="img" aria-label="Shared code editor with two cursors, chat and run output">
      <rect x="26" y="40" width="290" height="190" rx="8" fill="rgba(251,191,36,.04)" stroke={c} strokeOpacity=".35" />
      <g fill="#475569">
        <circle cx="42" cy="54" r="3" /><circle cx="54" cy="54" r="3" /><circle cx="66" cy="54" r="3" />
      </g>
      <g transform="translate(44 76)">
        {lines.map(([ind, w], i) => (
          <g key={i} transform={`translate(0 ${i * 20})`}>
            <text x="-10" y="9" fontFamily={mono} fontSize="8" fill="#475569">{i + 1}</text>
            <rect x={14 + ind * 16} width={w} height="8" rx="4" fill={i % 3 === 1 ? c : "#334155"} fillOpacity={i % 3 === 1 ? 0.55 : 0.9} />
          </g>
        ))}
        <g style={{ animation: "drift2 6s ease-in-out infinite" }}>
          <rect x="150" y="38" width="2" height="12" fill="#22d3ee" />
          <rect x="152" y="26" width="30" height="11" rx="2" fill="#22d3ee" />
          <text x="156" y="35" fontFamily={mono} fontSize="7" fill="#04050b" fontWeight="700">guest</text>
        </g>
        <g style={{ animation: "drift1 7s ease-in-out infinite" }}>
          <rect x="110" y="98" width="2" height="12" fill={c} />
          <rect x="112" y="86" width="22" height="11" rx="2" fill={c} />
          <text x="116" y="95" fontFamily={mono} fontSize="7" fill="#04050b" fontWeight="700">host</text>
        </g>
      </g>
      <rect x="334" y="40" width="120" height="190" rx="8" fill="rgba(251,191,36,.04)" stroke={c} strokeOpacity=".35" />
      <text x="346" y="58" fontFamily={mono} fontSize="8" fill="#64748b" letterSpacing="2">CHAT</text>
      {[0, 1, 2].map((i) => (
        <rect key={i} x={i % 2 ? 372 : 346} y={70 + i * 34} width="70" height="22" rx="8" fill={i % 2 ? "rgba(251,191,36,.25)" : "#1e293b"} />
      ))}
      <rect x="26" y="244" width="428" height="48" rx="8" fill="#05060d" stroke="rgba(148,163,255,.2)" />
      <text x="40" y="264" fontFamily={mono} fontSize="9" fill={c}>$ run</text>
      <text x="40" y="280" fontFamily={mono} fontSize="9" fill="#94a3b8">stdout ▸ executed by external service</text>
      <path className="dash-flow" d="M171 230 V244" stroke={c} strokeOpacity=".7" />
      <text x="26" y="30" fontFamily={mono} fontSize="9" fill="#64748b" letterSpacing="2">SOCKET.IO ROOM · MONACO</text>
    </svg>
  );
}

export const VISUALS: Record<string, (p: { c: string }) => JSX.Element> = {
  caliber: CaliberVisual,
  jagcoach: JagCoachVisual,
  aria: AriaVisual,
  tracker: TrackerVisual,
  security: SecurityVisual,
  interviewflow: InterviewFlowVisual,
};
