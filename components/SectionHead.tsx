import type { ReactNode } from "react";
import Reveal from "./Reveal";

export default function SectionHead({
  index,
  eyebrow,
  title,
  sub,
}: {
  index: string;
  eyebrow: string;
  title: ReactNode;
  sub?: string;
}) {
  return (
    <Reveal className="mb-14 md:mb-20 max-w-3xl">
      <p className="eyebrow mb-5 flex items-center gap-3">
        <span className="text-slate-500">{index}</span>
        <span className="h-px w-10 bg-indigo-400/40" />
        {eyebrow}
      </p>
      <h2 className="h2">{title}</h2>
      {sub && <p className="lead mt-6 max-w-2xl">{sub}</p>}
    </Reveal>
  );
}
