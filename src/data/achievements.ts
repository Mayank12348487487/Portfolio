export interface AchievementItem {
  id: string;
  kind: "Certification" | "Workshop" | "Hackathon";
  title: string;
  issuerOrContext: string;
  detail: string;
  accent: "cyan" | "magenta" | "purple";
}

export const achievementsData: AchievementItem[] = [
  {
    id: "tata-genai-analytics",
    kind: "Certification",
    title: "GenAI Powered Data Analytics Job Simulation",
    issuerOrContext: "Tata (via Forage) · Jul 2026",
    detail:
      "EDA and risk profiling, delinquency prediction with AI, and AI-driven collections strategy.",
    accent: "cyan",
  },
  {
    id: "sih-2024",
    kind: "Hackathon",
    title: "Smart India Hackathon (SIH) 2024",
    issuerOrContext: "Selected Participant · AgriVision",
    detail:
      "Built AgriVision, a CNN-based crop disease detection and yield prediction platform.",
    accent: "cyan",
  },
  {
    id: "genai-workshop",
    kind: "Workshop",
    title: "Generative AI Workshop",
    issuerOrContext: "LLMs, Prompt Engineering & AI Agent Systems",
    detail:
      "Hands-on exploration of large language models, structured prompt engineering, and autonomous AI agent architectures.",
    accent: "magenta",
  },
  {
    id: "mern-apna-college",
    kind: "Certification",
    title: "Full Stack Web Development — MERN Stack",
    issuerOrContext: "Apna College",
    detail:
      "End-to-end web engineering across MongoDB, Express, React, and Node.js to ship full-stack user-facing applications.",
    accent: "purple",
  },
  {
    id: "college-hackathon-2024",
    kind: "Hackathon",
    title: "College Hackathon 2024",
    issuerOrContext: "Selected Participant",
    detail:
      "Developed an AI chatbot featuring custom session handling and conversation memory management.",
    accent: "magenta",
  },
];
