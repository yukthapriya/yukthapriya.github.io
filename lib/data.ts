export const PROFILE = {
  name: "Yuktha Priya Masupalli",
  roles: "Software Engineer · AI/ML Engineer · Researcher",
  headline: ["Engineering intelligent systems.", "Exploring what comes next."],
  intro:
    "I build intelligent, reliable software across multimodal AI, machine learning systems, computer vision, generative AI, and distributed infrastructure. My work spans research experimentation and practical engineering—from model architectures and inference pipelines to scalable applications.",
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
    "I'm a software engineer with a background in computer science and a strong interest in building intelligent systems that are reliable, measurable, and useful.",
    "My work brings together machine learning, multimodal AI, computer vision, backend engineering, and systems infrastructure. I enjoy working across the stack—from understanding data and designing model architectures to implementing inference pipelines, evaluating system behavior, and building interfaces around them.",
    "I'm particularly interested in trustworthy AI, uncertainty-aware learning, model evaluation, AI security, and efficient machine learning systems.",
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
    blurb: "Systems that reason over text, images and audio, and are evaluated honestly.",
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
    blurb: "Training and serving models efficiently on real hardware.",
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
    blurb: "From vision-language retrieval to real-time tracking.",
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
    blurb: "Backends, interfaces and the glue that makes models usable.",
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
    blurb: "Where the work runs, scales and gets observed.",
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
      "A machine learning monitoring platform designed to make model behavior observable, evaluate prediction reliability, and support human review under distribution shifts.",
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
        "A deployed model can degrade without any visible failure, and raw accuracy says little about which individual predictions can be trusted. Under distribution shift, confidence scores are often the first thing to become misleading.",
      architecture:
        "Prediction events stream through Kafka into FastAPI services and are persisted in PostgreSQL. A React and TypeScript console receives live updates over WebSockets. Predictions the system is unsure about are routed to a reviewer queue, and every model version is tracked in a registry with lineage.",
      decisions: [
        "Treat reliability as a first-class output: calibration (ECE) and selective prediction (AURC) are reported next to accuracy.",
        "Let the system abstain. Uncertain predictions are deferred to a human reviewer instead of being forced into an answer.",
        "Use event streaming so ingestion stays decoupled from drift and evaluation analysis.",
      ],
      implementation:
        "Python services expose the ingestion, evaluation and registry APIs. Kafka carries prediction events, PostgreSQL stores predictions, reviewer decisions and model lineage, and the TypeScript frontend renders live monitoring state over WebSockets.",
      evaluation:
        "Evaluated on calibration and selective prediction against a baseline: ECE 0.0437 versus 0.1669, and AURC 0.155 versus 0.288. Lower is better for both.",
    },
  },
  {
    id: "jagcoach",
    n: "02",
    name: "JagCoach",
    tagline: "Multimodal AI Learning Platform",
    description:
      "A multimodal learning platform that combines audio, video, and text to support interactive learning experiences and contextual feedback.",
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
        "Feedback on spoken and recorded material is usually slow and detached from context. A learning tool needs to understand what was said, what was shown, and what material it relates to.",
      architecture:
        "Audio and video enter a processing layer. Speech is transcribed by a self-hosted Whisper service, and the transcript joins visual and textual signals. A retrieval step pulls relevant context before a model produces feedback. Each stage runs as its own inference service on cloud infrastructure.",
      decisions: [
        "Self-host Whisper so transcription is a service I control rather than an external dependency.",
        "Keep inference services modular so models can be replaced or scaled independently.",
        "Ground feedback with retrieval so responses are tied to the learner's own context.",
      ],
      implementation:
        "Python and PyTorch back the inference services, deployed on Google Cloud Platform. Retrieval-augmented generation connects transcripts and course context to the feedback model.",
    },
  },
  {
    id: "aria",
    n: "03",
    name: "ARIA",
    tagline: "Research Intelligence Assistant",
    description:
      "An AI-powered research assistant designed to help explore academic literature, retrieve relevant research, and work with scientific documents.",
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
        "Reading literature is slow, and general-purpose chat tools tend to answer without showing where a claim came from. Research work needs answers that stay attached to their sources.",
      architecture:
        "A Flask application searches arXiv, ingests PDFs, and extracts their text. Questions are answered by an LLM given the relevant passages, and responses carry citations back to the source documents.",
      decisions: [
        "Make answers citation-aware so every claim can be traced to a paper.",
        "Work with full PDFs rather than abstracts alone, so questions can be answered from the body of a paper.",
        "Keep the workflow shaped around how research is actually done: discover, read, question, cite.",
      ],
      implementation:
        "Python and Flask on the backend, arXiv for discovery, PDF text extraction for ingestion, and Claude Sonnet 4 for question answering over retrieved context.",
    },
  },
  {
    id: "tracker",
    n: "04",
    name: "Perception Tracker",
    tagline: "Detection and multi-object tracking in C++",
    description:
      "A computer vision tracking system that combines object detection and multi-object tracking to maintain consistent object identities across video frames.",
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
        "Detectors see each frame independently. Applications need the same object to keep the same identity through motion, overlap and brief disappearance.",
      architecture:
        "YOLOv8 detections come from ONNX Runtime inference. A Kalman filter predicts where each existing track should be in the next frame, and the Hungarian algorithm assigns detections to tracks by minimizing total matching cost.",
      decisions: [
        "Separate detection from tracking so the detector can change without touching the association logic.",
        "Use a Kalman filter for motion prediction, which keeps identities stable through noisy or missing detections.",
        "Export the model to ONNX and run it in C++ for a lightweight inference path.",
      ],
      implementation:
        "Written in C++17. ONNX Runtime executes the exported YOLOv8 model, and the tracker implements Kalman state estimation and optimal assignment between predicted tracks and new detections.",
      evaluation:
        "Evaluated over 3,000 processed frames, reaching 88.3% MOTA and 0.908 MOTP.",
    },
  },
  {
    id: "security",
    n: "05",
    name: "Agentic AI Security",
    tagline: "Defensive techniques for LLM applications",
    description:
      "An exploration of security and defensive techniques for LLM-powered applications, focusing on prompt injection, unsafe inputs, and guardrail-based protection.",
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
        "LLM applications mix trusted instructions with untrusted text. Once a model can read documents or call tools, a crafted input can try to override its instructions.",
      architecture:
        "Defense is layered. Inputs are validated, screened for injection patterns, and passed through guardrails before they reach the model. The model's output is validated again before anything downstream acts on it.",
      decisions: [
        "Defend in layers rather than relying on a single filter, since any one check can be bypassed.",
        "Validate outputs as well as inputs, because an injection that succeeds shows up in what the model produces.",
        "Test with adversarial inputs so each defense is measured against attacks.",
      ],
      implementation:
        "Python components for input and output validation, prompt injection defenses and guardrails, wrapped around LLM calls and exercised with adversarial test inputs.",
      evaluation:
        "Each defensive layer is exercised with adversarial test inputs, including prompt injection attempts and unsafe inputs.",
    },
  },
  {
    id: "interviewflow",
    n: "06",
    name: "InterviewFlow",
    tagline: "Collaborative live-coding platform",
    description:
      "A full-stack collaborative coding platform with authentication, persistent sessions, real-time editing and chat, and a pluggable code-execution layer.",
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
        "Working on code together needs low-latency shared state, a reliable notion of identity, and a safe way to run code that nobody has vetted.",
      architecture:
        "A React and Vite frontend embeds the Monaco editor and talks to a Node.js and Express backend. REST endpoints handle authentication and session persistence through Prisma, while a Socket.io server places each session in its own room and broadcasts editor and chat events. Code runs through an executor adapter that forwards to a configured external service.",
      decisions: [
        "Keep code execution outside the main process, behind a pluggable adapter (mock, public or self-hosted Piston, or Judge0), rather than sandboxing untrusted code inside the app.",
        "Use JWT for stateless authentication and Prisma for explicit data modeling and migrations.",
        "Start on SQLite for development while keeping the data layer easy to move to Postgres.",
        "Support Docker and an nginx reverse proxy so a self-hosted executor can sit behind API-key enforcement.",
      ],
      implementation:
        "JavaScript across the stack. Socket.io rooms synchronize editor state and chat, Prisma migrations define the schema, and the execution adapter returns stdout and stderr to the session. Docker artifacts and developer scripts cover local setup.",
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
    focus: "Probabilistic vision-language learning, uncertainty-aware embeddings, and medical image-report retrieval.",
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
    focus: "Robustness and reliability of contrastive vision-language models under image corruption and occlusion.",
    links: [{ href: "https://doi.org/10.1007/978-3-032-11999-5_15", label: "Springer · DOI" }],
  },
  {
    year: "2026",
    venue: "IEEE Pulse · vol. 17, no. 1, pp. 54–56, Jan.–Feb. 2026",
    title: "Uncertainty-Aware Vision–Language Learning Improves Chest X-Ray Retrieval",
    authors: "Elallaf, A., Masupalli, Y.P., Liang, G.",
    focus: "Uncertainty-aware vision-language learning applied to chest X-ray retrieval.",
    links: [{ href: "https://doi.org/10.1109/MPULS.2026.3659240", label: "IEEE · DOI" }],
  },
  {
    year: "2025",
    title:
      "Probabilistic Embedding for Enhancing Medical Imaging Model Trustworthiness Through Calibration via Gaussian Distribution",
    focus: "Gaussian probabilistic embeddings used to calibrate medical imaging models.",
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
    focus: "Improving the calibration of medical imaging models with probabilistic embeddings, for more reliable uncertainty estimates in medical image classification.",
    links: [{ href: "https://doi.org/10.1109/BigData62323.2024.10825661", label: "IEEE · DOI" }],
  },
];

export const FORTHCOMING = {
  artifact: {
    href: "https://zenodo.org/records/23792100",
    doi: "10.5281/zenodo.23792100",
    text: "Research artifact on Zenodo: the audited RLVD source files (1,074 Rust files, 537 vulnerable/safe pairs), scripts for data-quality and similarity audits, model training (TF-IDF, static random forest, CodeBERT, GraphCodeBERT, hybrid), a four-condition input ablation, and a 155-pair RustXec-derived control benchmark.",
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
      "Research engineering work involving Rust vulnerability detection, static analysis, machine learning, LLVM IR, control-flow analysis, and dataset evaluation.",
    tags: ["Rust", "Static analysis", "LLVM IR", "Control-flow analysis", "Machine learning"],
  },
  {
    role: "Graduate Research Assistant — Machine Learning",
    org: "Texas A&M University–San Antonio",
    period: "November 2024 – May 2025",
    summary:
      "Worked on uncertainty-aware multimodal learning, medical image-report retrieval, distributed GPU training, and machine learning evaluation.",
    tags: ["Multimodal learning", "Uncertainty", "Distributed GPU training", "Evaluation"],
  },
  {
    role: "Associate Data Engineer – GenAI",
    org: "DigitalSoft AI Solutions",
    period: "July 2023 – June 2024",
    summary:
      "Worked on Python, SQL, REST services, cloud infrastructure, data pipelines, LLM-based applications, knowledge graphs, and frontend development.",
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
    intro: "From raw audio, images and text to evaluated, grounded answers.",
    nodes: [
      {
        name: "Data ingestion",
        sub: "audio · video · image · text",
        text: "Inputs from every modality enter through typed ingest services. Schemas and checksums are validated at the boundary so later stages can assume well-formed data.",
      },
      {
        name: "Preprocessing",
        sub: "normalize · frame · tokenize",
        text: "Each modality gets its own normalization: resampling and framing for audio, frame sampling and resizing for images and video, cleaning and tokenization for text.",
      },
      {
        name: "Embedding generation",
        sub: "shared representation space",
        text: "Encoders map each modality into a shared space. In vision-language retrieval this is a contrastive dual encoder, and probabilistic variants output a distribution (mean and variance) rather than a single point.",
      },
      {
        name: "Retrieval",
        sub: "nearest-neighbour search",
        text: "Similarity search over the embedding index returns candidate matches. Embedding uncertainty can be used to down-weight ambiguous matches.",
      },
      {
        name: "Inference",
        sub: "modular model services",
        text: "Retrieved context conditions a generator or classifier. Running each model as its own service lets it be swapped or scaled without touching the rest of the pipeline.",
      },
      {
        name: "Evaluation",
        sub: "recall · calibration · robustness",
        text: "Retrieval recall, calibration error, selective-prediction curves, and robustness under corruption and occlusion. A pipeline is only as credible as what it is measured on.",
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
        text: "A distributed sampler gives every rank a distinct slice of the dataset each epoch, and background workers prefetch batches so the GPUs are not left waiting on I/O.",
      },
      {
        name: "GPU workers",
        sub: "one process per GPU",
        text: "Each rank owns one device, with its own seed and local batch. On HPC clusters these processes are launched and placed by Slurm.",
      },
      {
        name: "FSDP / DeepSpeed",
        sub: "sharded state",
        text: "Parameters, gradients and optimizer state are sharded across ranks (FSDP full-shard, DeepSpeed ZeRO), so a model larger than one GPU's memory can be trained. Mixed precision cuts memory further.",
      },
      {
        name: "NCCL communication",
        sub: "all-gather · reduce-scatter",
        text: "Parameter shards are all-gathered before compute and gradients are reduce-scattered after it, over NVLink or InfiniBand. Overlapping communication with computation is the main lever for throughput.",
      },
      {
        name: "Checkpointing",
        sub: "resumable state",
        text: "Sharded checkpoints are written periodically, including optimizer and RNG state, so a preempted job resumes from where it stopped instead of restarting.",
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
        text: "User messages, retrieved documents and tool results all arrive as text, and the model cannot inherently tell which parts are instructions and which are data.",
      },
      {
        name: "Validation",
        sub: "shape · length · encoding",
        text: "Cheap, deterministic checks come first: size limits, encoding normalization, schema checks, and allow-lists for the fields that must be structured.",
      },
      {
        name: "Prompt injection detection",
        sub: "override · hijack · indirect",
        text: "Screens for attempts to override instructions, hijack a role, or hide commands inside retrieved content, using pattern rules and classifier signals. Detection is probabilistic, so it is never the only layer.",
      },
      {
        name: "Guardrails",
        sub: "policy · scope",
        text: "A policy layer constrains what the model is allowed to do: instruction hierarchy, limited tool permissions, and refusal of requests outside the application's scope.",
      },
      {
        name: "Model",
        sub: "LLM",
        text: "The model runs with the narrowest context and permissions the task needs, so a successful injection has as little to act on as possible.",
      },
      {
        name: "Output validation",
        sub: "schema · leakage · policy",
        text: "Model output is checked before anything downstream acts on it: schema conformance, leaked secrets or personal data, and policy violations. A successful injection usually shows up here.",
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
        text: "Code is collected at function or crate granularity. Provenance such as project and commit is kept so splits can be made without related code on both sides.",
      },
      {
        name: "AST / static analysis",
        sub: "syntax · unsafe · lints",
        text: "Parsing yields a syntax tree for structural features, such as unsafe blocks. Static analyzers provide a baseline signal and a point of comparison for learned models.",
      },
      {
        name: "LLVM IR",
        sub: "control-flow graphs",
        text: "Compiling to LLVM Intermediate Representation exposes lower-level behavior and the control-flow graph that source text hides.",
      },
      {
        name: "Graph features",
        sub: "CFG · embeddings",
        text: "Graph structure from the control flow, combined with code embeddings, becomes the input representation for learning.",
      },
      {
        name: "ML classifier",
        sub: "vulnerable / not",
        text: "A classifier is trained over graph and embedding features to flag likely vulnerable code.",
      },
      {
        name: "Evaluation",
        sub: "leakage-aware",
        text: "Evaluation checks for leakage between train and test, such as duplicated or near-duplicate code, and examines dataset quality, so reported scores reflect generalization rather than memorization.",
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
