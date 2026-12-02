import { EXPERIENCE, FORTHCOMING, PROFILE, PROJECTS } from "./data";

export type Reply = { text: string; section?: string; label?: string };

export const INTRO: Reply = {
  text: "Hi, I'm Yuktha Priya. I'm an AI engineer and full-stack developer. I like owning the whole thing: training the model, building the service around it, and shipping the interface people use. Ask me about my projects, my research, or how I work.",
  section: "about",
  label: "About me",
};

export const SUGGESTIONS = [
  "Introduce yourself",
  "What do you do in multimodal AI?",
  "Tell me about Caliber",
  "Show me your research",
  "Where have you worked?",
  "How can I reach you?",
];

const has = (q: string, ...w: string[]) => w.some((x) => q.includes(x));

/** Answers are composed from this site's own content. Nothing is sent anywhere. */
export function answer(raw: string): Reply {
  const q = raw.toLowerCase();

  const proj = PROJECTS.find((p) => {
    const n = p.name.toLowerCase();
    return q.includes(n) || q.includes(n.split(" ")[0]) || (p.id === "interviewflow" && q.includes("interview flow"));
  });
  if (proj) {
    const m = proj.metrics?.length
      ? ` Results: ${proj.metrics.map((x) => `${x.label} ${x.value}${x.note ? ` (${x.note})` : ""}`).join(", ")}.`
      : "";
    return { text: `${proj.name}. ${proj.description}${m}`, section: "projects", label: "See the project" };
  }

  if (has(q, "multimodal", "multi-modal", "modalit"))
    return {
      text: "Multimodal means a system that works with more than one kind of input. In my research, MedProbCLIP links radiographs with their reports. In JagCoach, audio, video and text come together to give feedback. The part I care most about is checking that these models are reliable, not just accurate.",
      section: "systems",
      label: "See the pipeline",
    };

  if (has(q, "rust", "vulnerab", "leakage", "aixse"))
    return {
      text: `${FORTHCOMING.title}. It is an accepted regular paper at AIxSE 2026, and the research artifact is on Zenodo.`,
      section: "research",
      label: "Open research",
    };

  if (has(q, "research", "paper", "publi", "wacv", "citation", "scholar", "springer", "trustworth"))
    return {
      text: "My research is about reliable and trustworthy AI: uncertainty, multimodal representation learning, robustness and calibration. Published work includes MedProbCLIP at WACV 2026, a chapter in Springer's Generative AI in Healthcare, an IEEE Pulse article, and IEEE BigData 2024. A paper on benchmark leakage in Rust vulnerability detection is accepted at AIxSE 2026.",
      section: "research",
      label: "Open research",
    };

  if (has(q, "project", "built", "build", "portfolio", "work on", "working on"))
    return {
      text: `I've written up ${PROJECTS.length} projects: ${PROJECTS.map((p) => p.name).join(", ")}. Ask me about any of them.`,
      section: "projects",
      label: "See projects",
    };

  if (has(q, "experience", "worked", "work experience", "job", "career", "company", "employ"))
    return {
      text: `Right now I'm a ${EXPERIENCE[0].role.toLowerCase()} at ${EXPERIENCE[0].org}, working on Rust vulnerability detection. Before that I was a graduate research assistant in machine learning there, and an associate data engineer on GenAI at ${EXPERIENCE[2].org}.`,
      section: "experience",
      label: "See experience",
    };

  if (has(q, "education", "study", "studied", "degree", "university", "gpa", "school"))
    return {
      text: "I have an M.S. in Computer Science from Texas A&M University–San Antonio, with a 3.90 GPA, and a B.Tech in Computer Science and Engineering from Jawaharlal Nehru Technological University Anantapur.",
      section: "about",
      label: "See education",
    };

  if (has(q, "skill", "stack", "tech", "tools", "language", "python", "pytorch", "rust", "react", "domain", "good at"))
    return {
      text: "I work across machine learning and computer vision, LLMs and agents, ML infrastructure like vLLM, FSDP and DeepSpeed, and full-stack engineering with Python, TypeScript, Rust and C++.",
      section: "domains",
      label: "See domains",
    };

  if (has(q, "github", "code", "repo", "open source"))
    return { text: "My code is on GitHub at yukthapriya. The projects here link to their repositories.", section: "github", label: "See GitHub" };

  if (has(q, "contact", "email", "reach", "connect", "talk to you", "linkedin", "hello", "get in touch"))
    return {
      text: `You can email me at ${PROFILE.email}, or find me on LinkedIn, GitHub, Google Scholar and ResearchGate.`,
      section: "contact",
      label: "Go to contact",
    };

  if (has(q, "who", "introduc", "about you", "yourself", "hi ", "hello", "hey"))
    return INTRO;

  return {
    text: "I can talk about my projects, my research, my experience, my skills and how to reach me. Try one of the suggestions.",
  };
}
