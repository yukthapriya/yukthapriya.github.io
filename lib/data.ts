export const PROFILE = {
  name: "Yuktha Priya Masupalli",
  roles: "Software Engineer · AI/ML Engineer · Researcher",
  headline: ["Engineering intelligent systems.", "Exploring what comes next."],
  intro:
    "I build software and ML systems: multimodal AI, computer vision, generative AI, and the infrastructure that runs them. Some of the work is research and experiments, some is plain engineering, from model architectures and inference pipelines to the applications around them.",
  email: "yukthapriyamasupalli@gmail.com",
  links: {
    github: "https://github.com/yukthapriya",
    linkedin: "https://www.linkedin.com/in/yukthapriya/",
    scholar: "https://scholar.google.com/citations?user=UkX-bOYAAAAJ",
    researchgate: "https://www.researchgate.net/profile/Yuktha-Priya-Masupalli/research",
  },
  githubUser: "yukthapriya",
};

export const NAV = [
  { id: "about", label: "About" },
  { id: "domains", label: "Domains" },
  { id: "projects", label: "Projects" },
  { id: "research", label: "Research" },
  { id: "experience", label: "Experience" },
  { id: "systems", label: "Systems" },
  { id: "github", label: "GitHub" },
  { id: "contact", label: "Contact" },
];

export const ABOUT = {
  title: "A little about how I build.",
  paragraphs: [
    "I'm a software engineer who works where machine learning meets real software. I want a model to be more than a good number in a notebook: it should run, it should be measurable, and it should be something you can trust.",
    "I've worked on both sides. In development and research I prototype architectures, run experiments and train on multi-GPU clusters. In production I've built services, data pipelines and LLM-based applications on cloud infrastructure, along with the less glamorous parts: schemas, APIs and deployment.",
    "These days most of my time goes to trustworthy AI: uncertainty-aware learning, evaluation, AI security and efficient ML systems. The question I keep coming back to is how you know a model is right, and what the system should do when it isn't sure.",
  ],
  practice: [
    {
      title: "In development",
      items: ["Model architectures and experiments", "Multi-GPU training with FSDP, DeepSpeed and NCCL", "Evaluation: calibration, robustness, leakage audits", "Prototypes like Caliber, ARIA and Perception Tracker"],
    },
    {
      title: "In production",
      items: ["Python, SQL and REST services", "Data pipelines and cloud infrastructure", "LLM-based applications and knowledge graphs", "Frontends in React and Angular"],
    },
  ],
  education: [
    {
      school: "Texas A&M University–San Antonio",
      degree: "M.S. Computer Science",
      period: "August 2024 – December 2025",
      detail: "GPA 3.90 / 4.00",
    },
    {
      school: "Jawaharlal Nehru Technological University Anantapur",
      degree: "B.Tech Computer Science and Engineering",
      period: "2020 – 2023",
      detail: "",
    },
  ],
};

export type Domain = {
  id: string;
  label: string;
  short: string;
  blurb: string;
  accent: string;
  items: string[];
  links: string[];
};

export const DOMAINS: Domain[] = [
  {
    id: "ai",
    label: "Artificial Intelligence",
    short: "AI",
    blurb: "Models that work across text, images and audio, and a habit of checking whether they actually work.",
    accent: "#a78bfa",
    items: [
      "Multimodal AI",
      "Generative AI",
      "Large Language Models",
      "Retrieval-Augmented Generation",
      "Agentic AI",
      "Model Evaluation",
      "AI Safety and Security",
    ],
    links: ["mlsys", "cv"],
  },
  {
    id: "mlsys",
    label: "Machine Learning Systems",
    short: "ML Systems",
    blurb: "Training and serving models on real hardware without wasting it.",
    accent: "#818cf8",
    items: [
      "PyTorch",
      "Distributed Training",
      "Model Inference",
      "GPU Computing",
      "CUDA",
      "DeepSpeed",
      "FSDP",
      "NCCL",
      "Linux",
      "Slurm / HPC",
    ],
    links: ["ai", "cloud"],
  },
  {
    id: "cv",
    label: "Computer Vision",
    short: "Vision",
    blurb: "Vision-language retrieval on one end, real-time tracking on the other.",
    accent: "#60a5fa",
    items: [
      "Vision Transformers",
      "Image-Text Retrieval",
      "Object Detection",
      "Multi-Object Tracking",
      "ONNX Runtime",
    ],
    links: ["ai", "mlsys"],
  },
  {
    id: "swe",
    label: "Software Engineering",
    short: "Engineering",
    blurb: "Backends, frontends and the glue that makes a model usable.",
    accent: "#22d3ee",
    items: [
      "Python",
      "C++",
      "Rust",
      "JavaScript / TypeScript",
      "FastAPI",
      "Flask",
      "React",
      "Angular",
      "PostgreSQL",
      "Kafka",
      "REST APIs",
      "WebSockets",
    ],
    links: ["cloud", "ai"],
  },
  {
    id: "cloud",
    label: "Cloud and Infrastructure",
    short: "Infrastructure",
    blurb: "Where everything runs, scales and gets monitored.",
    accent: "#38bdf8",
    items: [
      "AWS",
      "Google Cloud Platform",
      "Docker",
      "Distributed Systems",
      "Spark",
      "Airflow",
      "Dask",
      "Git",
    ],
    links: ["swe", "mlsys"],
  },
];

export type Project = {
  id: string;
  n: string;
  name: string;
  tagline: string;
  description: string;
  accent: string;
  features: string[];
  tech: string[];
  repo?: string; // verified public repository name under github.com/yukthapriya
  metrics?: { label: string; value: string; note?: string }[];
  details: {
    problem: string;
    architecture: string;
    decisions: string[];
    implementation: string;
    evaluation?: string;
  };
};

export const PROJECTS: Project[] = [
  {
    id: "caliber",
    n: "01",
    name: "Caliber",
    tagline: "ML Monitoring and Reliability Platform",
    description:
      "A monitoring platform for ML models. It shows how a model is behaving, measures how reliable its predictions are, and sends uncertain cases to a person when the data shifts.",
    accent: "#818cf8",
    features: [
      "Prediction monitoring and model evaluation",
      "Drift detection",
      "Selective prediction and uncertainty analysis",
      "Reviewer queue",
      "Model registry and lineage",
      "Real-time monitoring interface",
    ],
    tech: ["Python", "FastAPI", "PostgreSQL", "Kafka", "React", "TypeScript", "WebSockets"],
    repo: "Caliber",
    metrics: [
      { label: "ECE", value: "0.0437", note: "baseline 0.1669" },
      { label: "AURC", value: "0.155", note: "baseline 0.288" },
    ],
    details: {
      problem:
        "A model can get worse in production without anything visibly breaking, and accuracy alone doesn't tell you which predictions to trust. When the data shifts, confidence scores are usually the first thing to go wrong.",
      architecture:
        "Prediction events go through Kafka to FastAPI services and into PostgreSQL. A React and TypeScript console gets live updates over WebSockets. Predictions the system is unsure about land in a reviewer queue, and every model version is tracked in a registry with its lineage.",
      decisions: [
        "I report calibration (ECE) and selective prediction (AURC) next to accuracy, since those say whether a prediction can be trusted.",
        "The system can abstain. Uncertain predictions go to a reviewer instead of being forced into an answer.",
        "Kafka keeps ingestion separate from drift detection and evaluation, so neither blocks the other.",
      ],
      implementation:
        "FastAPI services handle ingestion, evaluation and the registry. Kafka carries prediction events, PostgreSQL stores predictions, reviewer decisions and model lineage, and the React frontend shows live state over WebSockets.",
      evaluation:
        "Compared against a baseline, ECE is 0.0437 versus 0.1669 and AURC is 0.155 versus 0.288. Lower is better for both.",
    },
  },
  {
    id: "jagcoach",
    n: "02",
    name: "JagCoach",
    tagline: "Multimodal AI Learning Platform",
    description:
      "A learning platform that takes audio, video and text together and gives feedback based on context.",
    accent: "#22d3ee",
    features: [
      "Audio transcription using self-hosted Whisper",
      "Audio and video processing",
      "AI-powered learning feedback",
      "Context-aware retrieval",
      "Modular inference services",
      "Cloud-based application architecture",
    ],
    tech: ["Python", "PyTorch", "Whisper", "GCP", "Multimodal AI", "RAG"],
    
    details: {
      problem:
        "Feedback on spoken or recorded work is slow and usually ignores context. A learning tool needs to know what was said, what was shown, and what material it relates to.",
      architecture:
        "Audio and video go through a processing layer. A self-hosted Whisper service transcribes the speech, and the transcript is combined with the visual and text signals. A retrieval step pulls in relevant context before the model writes feedback. Each stage runs as its own inference service in the cloud.",
      decisions: [
        "Whisper is self-hosted, so transcription is a service I control.",
        "Inference runs as separate services, so I can swap or scale a model without touching the rest.",
        "Feedback goes through retrieval first, so it's tied to the learner's own material.",
      ],
      implementation:
        "Python and PyTorch behind the inference services, deployed on Google Cloud Platform, with retrieval-augmented generation connecting transcripts and course context to the feedback model.",
    },
  },
  {
    id: "aria",
    n: "03",
    name: "ARIA",
    tagline: "Research Intelligence Assistant",
    description:
      "A research assistant for working with academic literature: find papers, read PDFs, ask questions, get answers with citations.",
    accent: "#a78bfa",
    features: [
      "Research paper discovery",
      "PDF processing",
      "Context-aware question answering",
      "Citation-aware responses",
      "Academic research workflows",
    ],
    tech: ["Python", "Flask", "LLMs", "Claude Sonnet 4", "arXiv", "PDF processing"],
    repo: "ARIA-Research-Agent",
    details: {
      problem:
        "Reading literature takes time, and general chat tools answer without showing where a claim came from. For research I want answers that point back to the source.",
      architecture:
        "A Flask app searches arXiv, downloads PDFs and extracts the text. An LLM answers questions using the relevant passages, and each response cites the documents it used.",
      decisions: [
        "Answers carry citations, so any claim can be traced back to a paper.",
        "It works from the full PDF, not just the abstract, so questions can be answered from the body of a paper.",
        "The workflow follows how I actually research: find, read, ask, cite.",
      ],
      implementation:
        "Python and Flask, arXiv for discovery, PDF text extraction for ingestion, and Claude Sonnet 4 for answering over the retrieved context.",
    },
  },
  {
    id: "tracker",
    n: "04",
    name: "Perception Tracker",
    tagline: "Detection and multi-object tracking in C++",
    description:
      "A tracker that pairs object detection with multi-object tracking so each object keeps the same ID across video frames.",
    accent: "#60a5fa",
    features: [
      "YOLOv8 object detection",
      "ONNX inference",
      "Kalman filtering",
      "Hungarian assignment",
      "Multi-object tracking",
    ],
    tech: ["C++17", "YOLOv8", "ONNX Runtime", "Kalman Filter"],
    repo: "perception-tracker",
    metrics: [
      { label: "MOTA", value: "88.3%" },
      { label: "MOTP", value: "0.908" },
      { label: "Frames", value: "3,000" },
    ],
    details: {
      problem:
        "A detector looks at each frame on its own. Applications need the same object to keep its identity through motion, overlap and short disappearances.",
      architecture:
        "YOLOv8 detections come from ONNX Runtime. A Kalman filter predicts where each existing track should be in the next frame, and the Hungarian algorithm matches detections to tracks by minimizing the total cost.",
      decisions: [
        "Detection and tracking are separate, so I can change the detector without touching the association logic.",
        "The Kalman filter keeps IDs stable when detections are noisy or missing.",
        "The model is exported to ONNX and run from C++ for a lightweight inference path.",
      ],
      implementation:
        "Written in C++17. ONNX Runtime runs the exported YOLOv8 model, and the tracker handles Kalman state estimation and optimal assignment between predicted tracks and new detections.",
      evaluation:
        "Over 3,000 processed frames it reaches 88.3% MOTA and 0.908 MOTP.",
    },
  },
  {
    id: "security",
    n: "05",
    name: "Agentic AI Security",
    tagline: "Defensive techniques for LLM applications",
    description:
      "My work on defending LLM applications: prompt injection, unsafe inputs, and guardrails.",
    accent: "#fb7185",
    features: [
      "Prompt injection defense",
      "Input and output validation",
      "LLM guardrails",
      "Adversarial input testing",
      "AI application security",
    ],
    tech: ["Python", "LLMs", "AI security", "Prompt injection defenses"],
    repo: "agentic-ai-chatbot-defense",
    details: {
      problem:
        "LLM apps mix trusted instructions with untrusted text. Once a model reads documents or calls tools, a crafted input can try to override what it was told.",
      architecture:
        "The defense has layers. Inputs are validated, checked for injection patterns, and passed through guardrails before they reach the model. The output gets validated again before anything downstream acts on it.",
      decisions: [
        "Layers instead of one filter, since any single check can be bypassed.",
        "Output is validated too, because a successful injection shows up in what the model produces.",
        "Each defense is tested against adversarial inputs.",
      ],
      implementation:
        "Python components for input and output validation, prompt injection defenses and guardrails around the LLM calls, tested with adversarial inputs.",
      evaluation:
        "Each layer is tested with adversarial inputs, including prompt injection attempts and unsafe inputs.",
    },
  },
  {
    id: "interviewflow",
    n: "06",
    name: "InterviewFlow",
    tagline: "Collaborative live-coding platform",
    description:
      "A collaborative live-coding app with login, saved sessions, real-time editing and chat, and a swappable service for running code.",
    accent: "#fbbf24",
    features: [
      "JWT authentication",
      "Persistent sessions with Prisma migrations",
      "Real-time collaborative editing with Monaco and Socket.io",
      "In-session chat",
      "Local video preview and a WebRTC signaling foundation",
      "Pluggable code execution (mock, Piston, Judge0)",
    ],
    tech: ["React", "Vite", "Node.js", "Express", "Socket.io", "Monaco Editor", "Prisma", "JWT", "Docker", "nginx"],
    repo: "InterviewFlow",
    details: {
      problem:
        "Working on code together needs low-latency shared state, a reliable idea of who's who, and a safe way to run code nobody has reviewed.",
      architecture:
        "A React and Vite frontend with the Monaco editor talks to a Node.js and Express backend. REST endpoints handle login and saved sessions through Prisma, and a Socket.io server gives each session its own room for editor and chat events. Code runs through an adapter that calls an external execution service.",
      decisions: [
        "Code execution stays outside the main process behind a swappable adapter (mock, public or self-hosted Piston, or Judge0). I didn't want to sandbox untrusted code inside the app itself.",
        "JWT for authentication, Prisma for data modeling and migrations.",
        "SQLite in development, with the data layer easy to move to Postgres.",
        "Docker and an nginx reverse proxy are supported, so a self-hosted executor can sit behind an API key.",
      ],
      implementation:
        "JavaScript throughout. Socket.io rooms sync the editor and chat, Prisma migrations define the schema, and the adapter returns stdout and stderr to the session. Docker files and dev scripts cover local setup.",
    },
  },
];

export type Link = { href: string; label: string };

export type Publication = {
  year: string;
  venue?: string;
  title: string;
  authors?: string;
  focus: string;
  links: Link[];
};

export const SCHOLAR = PROFILE.links.scholar;
export const RESEARCHGATE = PROFILE.links.researchgate;

export const PUBLICATIONS: Publication[] = [
  {
    year: "2026",
    venue: "IEEE/CVF Winter Conference on Applications of Computer Vision (WACV)",
    title:
      "MedProbCLIP: Probabilistic Adaptation of Vision-Language Foundation Model for Reliable Radiograph-Report Retrieval",
    focus: "Probabilistic vision-language learning with uncertainty-aware embeddings, applied to retrieval between radiographs and their reports.",
    links: [
      { href: "https://arxiv.org/abs/2602.16019", label: "arXiv" },
      { href: "https://github.com/yukthapriya/MedProbCLIP--multimodal-medical-imaging-", label: "Code" },
    ],
  },
  {
    year: "2026",
    venue: "Generative AI in Healthcare · Studies in Computational Intelligence, vol. 1245 · Springer, Cham",
    title: "Benchmarking Robustness of Contrastive Learning Models for Medical Image-Report Retrieval",
    authors: "Deanda, D., Masupalli, Y.P., Yang, J., Lee, Y., Cao, Z., Liang, G.",
    focus: "How well contrastive vision-language models hold up under image corruption and occlusion.",
    links: [{ href: "https://doi.org/10.1007/978-3-032-11999-5_15", label: "Springer · DOI" }],
  },
  {
    year: "2026",
    venue: "IEEE Pulse · vol. 17, no. 1, pp. 54–56, Jan.–Feb. 2026",
    title: "Uncertainty-Aware Vision–Language Learning Improves Chest X-Ray Retrieval",
    authors: "Elallaf, A., Masupalli, Y.P., Liang, G.",
    focus: "Uncertainty-aware vision-language learning for chest X-ray retrieval.",
    links: [{ href: "https://doi.org/10.1109/MPULS.2026.3659240", label: "IEEE · DOI" }],
  },
  {
    year: "2025",
    title:
      "Probabilistic Embedding for Enhancing Medical Imaging Model Trustworthiness Through Calibration via Gaussian Distribution",
    focus: "Using Gaussian probabilistic embeddings to calibrate medical imaging models.",
    links: [
      {
        href: "https://www.embs.org/pulse/articles/probabilistic-embedding-for-enhancing-medical-imaging-model-trustworthiness-through-calibration-via-gaussian-distribution/",
        label: "IEEE EMBS Pulse",
      },
    ],
  },
  {
    year: "2024",
    venue: "2024 IEEE International Conference on Big Data (BigData) · Washington, DC · pp. 4490–4496",
    title: "Improving Medical Imaging Model Calibration through Probabilistic Embedding",
    authors: "Han, B., Masupalli, Y.P., Xing, X., Liang, G.",
    focus: "Calibrating medical imaging models with probabilistic embeddings to get more reliable uncertainty estimates for image classification.",
    links: [{ href: "https://doi.org/10.1109/BigData62323.2024.10825661", label: "IEEE · DOI" }],
  },
];

export const FORTHCOMING = {
  artifact: {
    href: "https://zenodo.org/records/23792100",
    doi: "10.5281/zenodo.23792100",
    text: "The research artifact is on Zenodo: the audited RLVD source files (1,074 Rust files, 537 vulnerable/safe pairs), scripts for the data-quality and similarity audits, model training (TF-IDF, static random forest, CodeBERT, GraphCodeBERT, hybrid), a four-condition input ablation, and a 155-pair control benchmark derived from RustXec.",
  },
  code: [
    { href: "https://anonymous.4open.science/r/rust-vuln-dataset-6BB8/README.md", label: "Dataset (4open.science)" },
    { href: "https://github.com/yukthapriya/rust-vuln-benchmark-leakage", label: "Benchmark leakage audit" },
    { href: "https://github.com/yukthapriya/Rust-vuln-detector-ML-and-Static-Analysis", label: "Detector: ML + static analysis" },
  ],
  venue: "AIxSE 2026 — Accepted Regular Paper",
  title:
    "Benchmark Leakage in AI-Based Rust Vulnerability Detection: An Empirical Audit of Code Embeddings, Static Analysis, and Dataset Quality",
  focus: [
    "Rust vulnerability detection",
    "Code embeddings",
    "Static analysis",
    "LLVM Intermediate Representation",
    "Dataset quality and leakage",
    "Evaluation methodology",
  ],
};

export const EXPERIENCE = [
  {
    role: "Software Engineer",
    org: "Texas A&M University–San Antonio",
    period: "February 2026 – Present",
    summary:
      "Research engineering on Rust vulnerability detection: static analysis, machine learning, LLVM IR, control-flow analysis and dataset evaluation.",
    tags: ["Rust", "Static analysis", "LLVM IR", "Control-flow analysis", "Machine learning"],
  },
  {
    role: "Graduate Research Assistant — Machine Learning",
    org: "Texas A&M University–San Antonio",
    period: "November 2024 – May 2025",
    summary:
      "Research on uncertainty-aware multimodal learning and medical image-report retrieval, including distributed GPU training and ML evaluation.",
    tags: ["Multimodal learning", "Uncertainty", "Distributed GPU training", "Evaluation"],
  },
  {
    role: "Associate Data Engineer – GenAI",
    org: "DigitalSoft AI Solutions",
    period: "July 2023 – June 2024",
    summary:
      "Python, SQL, REST services and cloud infrastructure, plus data pipelines, LLM-based applications, knowledge graphs and some frontend work.",
    tags: ["Python", "SQL", "REST", "Data pipelines", "LLM applications", "Knowledge graphs"],
  },
];

export type PipelineNode = { name: string; sub: string; text: string };
export type Pipeline = { id: string; label: string; accent: string; intro: string; nodes: PipelineNode[] };

export const PIPELINES: Pipeline[] = [
  {
    id: "multimodal",
    label: "Multimodal AI",
    accent: "#a78bfa",
    intro: "From raw audio, images and text to evaluated answers.",
    nodes: [
      {
        name: "Data ingestion",
        sub: "audio · video · image · text",
        text: "Audio, video, images and text come in through typed ingest services. I validate schemas and checksums at the boundary so the later stages can assume clean input.",
      },
      {
        name: "Preprocessing",
        sub: "normalize · frame · tokenize",
        text: "Each modality gets its own treatment: resampling and framing for audio, frame sampling and resizing for images and video, cleaning and tokenizing for text.",
      },
      {
        name: "Embedding generation",
        sub: "shared representation space",
        text: "Encoders map every modality into one shared space. For vision-language retrieval that's a contrastive dual encoder, and in the probabilistic version each embedding is a distribution (mean and variance) instead of a single point.",
      },
      {
        name: "Retrieval",
        sub: "nearest-neighbour search",
        text: "Nearest-neighbor search over the embedding index. The uncertainty in an embedding can be used to down-weight ambiguous matches.",
      },
      {
        name: "Inference",
        sub: "modular model services",
        text: "The retrieved context feeds a generator or classifier. Each model runs as its own service, so it can be swapped or scaled on its own.",
      },
      {
        name: "Evaluation",
        sub: "recall · calibration · robustness",
        text: "Recall for retrieval, calibration error, selective-prediction curves, and robustness under corruption and occlusion. The pipeline is only as credible as what it's measured on.",
      },
    ],
  },
  {
    id: "training",
    label: "Distributed training",
    accent: "#818cf8",
    intro: "Keeping many GPUs busy on one model.",
    nodes: [
      {
        name: "Data loading",
        sub: "sharded · prefetched",
        text: "A distributed sampler gives each rank its own slice of the data every epoch. Background workers prefetch batches so the GPUs aren't waiting on I/O.",
      },
      {
        name: "GPU workers",
        sub: "one process per GPU",
        text: "One process per GPU, each with its own device, seed and local batch. On HPC clusters Slurm launches and places them.",
      },
      {
        name: "FSDP / DeepSpeed",
        sub: "sharded state",
        text: "Parameters, gradients and optimizer state are sharded across ranks (FSDP full-shard, DeepSpeed ZeRO), so a model bigger than one GPU's memory can still train. Mixed precision saves more.",
      },
      {
        name: "NCCL communication",
        sub: "all-gather · reduce-scatter",
        text: "Shards are all-gathered before compute and gradients are reduce-scattered afterward, over NVLink or InfiniBand. Overlapping that communication with compute matters most for throughput.",
      },
      {
        name: "Checkpointing",
        sub: "resumable state",
        text: "Sharded checkpoints are written regularly, with optimizer and RNG state, so a preempted job picks up where it stopped.",
      },
    ],
  },
  {
    id: "security",
    label: "AI security",
    accent: "#fb7185",
    intro: "Layered defense around an LLM that reads untrusted text.",
    nodes: [
      {
        name: "Input",
        sub: "untrusted text",
        text: "User messages, retrieved documents and tool results all arrive as text, and the model can't reliably tell instructions from data.",
      },
      {
        name: "Validation",
        sub: "shape · length · encoding",
        text: "The cheap, deterministic checks go first: size limits, encoding normalization, schema checks, and allow-lists for fields that have to be structured.",
      },
      {
        name: "Prompt injection detection",
        sub: "override · hijack · indirect",
        text: "Looks for attempts to override instructions, hijack a role, or hide commands in retrieved content, using pattern rules and classifier signals. Detection is probabilistic, so it's never the only layer.",
      },
      {
        name: "Guardrails",
        sub: "policy · scope",
        text: "A policy layer limits what the model may do: instruction hierarchy, narrow tool permissions, and refusing requests outside the app's scope.",
      },
      {
        name: "Model",
        sub: "LLM",
        text: "The model gets the least context and permission the task needs, so a successful injection has little to work with.",
      },
      {
        name: "Output validation",
        sub: "schema · leakage · policy",
        text: "Output is checked before anything downstream acts on it: schema, leaked secrets or personal data, policy violations. A successful injection usually shows up here.",
      },
    ],
  },
  {
    id: "rust",
    label: "Rust vulnerability analysis",
    accent: "#22d3ee",
    intro: "Learning from program structure, and auditing the benchmark itself.",
    nodes: [
      {
        name: "Rust source",
        sub: "crates · functions",
        text: "Code is collected at function or crate level, and I keep provenance (project, commit) so train and test splits don't share related code.",
      },
      {
        name: "AST / static analysis",
        sub: "syntax · unsafe · lints",
        text: "Parsing gives a syntax tree for structural features such as unsafe blocks. Static analyzers give a baseline to compare the learned models against.",
      },
      {
        name: "LLVM IR",
        sub: "control-flow graphs",
        text: "Compiling to LLVM IR exposes lower-level behavior and the control-flow graph, which the source text hides.",
      },
      {
        name: "Graph features",
        sub: "CFG · embeddings",
        text: "Control-flow graph structure plus code embeddings become the input to the model.",
      },
      {
        name: "ML classifier",
        sub: "vulnerable / not",
        text: "A classifier trained on the graph and embedding features flags likely vulnerable code.",
      },
      {
        name: "Evaluation",
        sub: "leakage-aware",
        text: "I check for leakage between train and test, like duplicate or near-duplicate code, and look at dataset quality, so the scores reflect generalization and not memorization.",
      },
    ],
  },
];

/** Curated, verified public repositories (live stats are fetched from the GitHub API). */
export const SELECTED_REPOS = [
  "Caliber",
  "perception-tracker",
  "ARIA-Research-Agent",
  "InterviewFlow",
  "rust-vuln-benchmark-leakage",
  "uncertainty-aware-kv-cache-routing",
];
