export type Project = {
  id: number;
  act: string;
  title: string;
  sub: string;
  repo: string;
  award?: boolean;
  hook: string;
  desc: string;
  points: string[];
  tech: string[];
  live: string | null;
  src: string;
};

export type NavItem = { num: string; label: string; href: string; page: number };

export type SkillGroup = {
  n: string;
  cat: string;
  face: "ultra" | "rye" | "abril" | "gothic";
  items: string[];
  fullRow?: boolean;
};

export const CONTACT = {
  email: "sayamdamor05@gmail.com",
  github: "https://github.com/sayamdamor05",
  linkedin: "https://www.linkedin.com/in/sayamdamor",
};

export const NAV: NavItem[] = [
  { num: "II", label: "Home", href: "#bill", page: 1 },
  { num: "III", label: "About", href: "#about", page: 2 },
  { num: "IV", label: "Exhibitions", href: "#exhibitions", page: 3 },
  { num: "V", label: "Skills", href: "#inventory", page: 4 },
  { num: "VI", label: "Calling Card", href: "#calling-card", page: 5 },
];

export const PROJECTS: Project[] = [
  {
    id: 0,
    act: "Act I",
    title: "ODYSSEY",
    sub: "MARS-09",
    repo: "Jalebi",
    award: true,
    hook: "Autonomous Mars-rover route planning that replans around hidden hazards and logs every decision.",
    desc: "Autonomous Mars-rover traverse planning under uncertainty. It plans a route from orbital data, discovers hidden hazards, replans by itself, and logs every decision alongside the evidence behind it.",
    points: [
      "Bayesian belief map of the terrain",
      "Risk-aware A* planner with Pareto-optimal routes",
      "AI4MARS U-Net perception model",
      "Real NASA HiRISE terrain data",
      "147 tests",
    ],
    tech: ["Python", "PyTorch", "NumPy", "Streamlit"],
    live: "https://mars09.streamlit.app",
    src: "https://github.com/sayamdamor05/Jalebi",
  },
  {
    id: 1,
    act: "Act II",
    title: "PodSeek",
    sub: "Semantic Search",
    repo: "podseek",
    hook: "Semantic search for YouTube transcripts that jumps to the exact matching moment.",
    desc: "AI semantic search for YouTube. Paste a video URL, search the transcript by concept or keyword, and jump straight to the matching moment.",
    points: [
      "Transcript embeddings via Google Gemini",
      "Vector search on PostgreSQL + pgvector",
      "Dockerised with CI",
    ],
    tech: ["Next.js", "TypeScript", "Gemini", "pgvector"],
    live: "https://podseek.netlify.app",
    src: "https://github.com/sayamdamor05/podseek",
  },
  {
    id: 2,
    act: "Act III",
    title: "LokVani",
    sub: "AI",
    repo: "lokvani-ai",
    hook: "A voice-first AI assistant for India’s farmers and micro-vendors, with human verification for high-stakes answers.",
    desc: "Users speak in Hindi or English. A Gemini risk classifier routes high-stakes answers — loans, schemes, pesticide dosage — to a local Kirana-store “Trust Node” for human verification. Includes a crowdsourced Mandi price feed. Built for “AI for Public Good”.",
    points: [
      "Web Speech API speech-to-text & text-to-speech",
      "Gemini risk classifier with human-in-the-loop",
      "Crowdsourced Mandi price feed",
    ],
    tech: ["React", "Web Speech API", "Gemini"],
    live: "https://lokvani-ai.vercel.app/",
    src: "https://github.com/sayamdamor05/lokvani-ai",
  },
  {
    id: 3,
    act: "Act IV",
    title: "FSOC PAT",
    sub: "Virtual Simulator",
    repo: "Project-Shawrma",
    hook: "A 3D simulator for pointing, acquisition and tracking in free-space optical links.",
    desc: "A 3D simulator for Pointing, Acquisition & Tracking in free-space optical communication, with live telemetry and benchmarking.",
    points: [
      "PID-gain tuning",
      "Jitter, turbulence & line-of-sight-loss injection",
      "Live telemetry over WebSocket",
      "Desktop build via Tauri",
    ],
    tech: ["React", "Three.js", "WebSockets", "Tauri"],
    live: null,
    src: "https://github.com/sayamdamor05/Project-Shawrma",
  },
  {
    id: 4,
    act: "Act V",
    title: "YAKITODO",
    sub: "Pixel RPG",
    repo: "project-yakitori",
    hook: "A pixel-art RPG to-do app with quests, levels, streaks and analytics.",
    desc: "A gamified RPG to-do app with quests, leveling, streaks, a shop, a drone companion, a study room, analytics and retro audio.",
    points: [
      "Quests, levels, streaks & shop",
      "Drone companion & study room",
      "Firebase Auth, Helmet & rate-limit security",
    ],
    tech: ["React", "TypeScript", "Express", "MongoDB", "Firebase"],
    live: "https://yakitodo.vercel.app/",
    src: "https://github.com/sayamdamor05/project-yakitori",
  },
];

export const SKILLS: SkillGroup[] = [
  { n: "Nº 1", cat: "Languages", face: "ultra", items: ["TypeScript", "JavaScript", "Python"] },
  { n: "Nº 2", cat: "Frontend", face: "rye", items: ["React", "Next.js", "Vite", "Tailwind CSS", "GSAP", "Recharts"] },
  { n: "Nº 3", cat: "Backend", face: "abril", items: ["Node.js", "Express", "REST APIs"] },
  { n: "Nº 4", cat: "Data", face: "gothic", items: ["PostgreSQL + pgvector", "MongoDB", "Firebase"] },
  { n: "Nº 5", cat: "AI & ML", face: "rye", items: ["Google Gemini (LLM + embeddings)", "PyTorch", "U-Net segmentation", "Bayesian inference"] },
  { n: "Nº 6", cat: "Scientific Python", face: "abril", items: ["NumPy", "SciPy", "Pandas", "Plotly", "Streamlit", "Rasterio"] },
  { n: "Nº 7", cat: "Tooling & Deploy", face: "gothic", fullRow: true, items: ["Git", "GitHub Actions CI", "Docker", "Netlify", "Streamlit Cloud", "Cloudinary"] },
];
