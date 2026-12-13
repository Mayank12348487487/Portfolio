export interface DisciplinePerspective {
  id: "build" | "teach" | "connect";
  index: string;
  buttonLabel: string;
  caption: string;
  headline: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  steps: [string, string, string];
}

export interface JourneyMilestone {
  year: string;
  title: string;
  detail: string;
  linkLabel?: string;
  linkHref?: string;
}

export const profileData = {
  brandName: "NEURAL MIRROR",
  firstName: "Mayank",
  lastName: "Joshi",
  fullName: "Mayank Joshi",
  monogram: "MJ.",
  concept: "Where Human Intelligence Meets Artificial Intelligence.",
  role: "AI/ML ENGINEER. DATA SCIENTIST. AGENTIC AI & NLP.",
  locationTag: "DELHI, INDIA · THINKING BEYOND",
  heroKicker: "WHERE HUMAN INTELLIGENCE MEETS ARTIFICIAL INTELLIGENCE",
  heroDescriptionLine1: "I build intelligent systems, agentic AI workflows,",
  heroDescriptionLine2: "and production machine learning pipelines.",
  availability: "OPEN TO AI/ML, DATA SCIENCE & GENAI OPPORTUNITIES",
  resumePath: "/resume.pdf",
  resumeFileName: "Mayank_Joshi_Resume.pdf",

  proofStrip: [
    {
      valueMain: "0.24→0.74",
      accentChar: "→",
      label: "Precision@50 lift (~3x) at FlyRankAI search ranking pipeline",
    },
    {
      valueMain: "94",
      accentChar: "%",
      label: "ROC-AUC achieved in Financial Fraud Detection (284K records)",
    },
    {
      valueMain: "~8.1",
      accentChar: "ms",
      label: "GPU latency at ~123+ FPS & 71.0% mAP@50 (YOLOv8 ONNX)",
    },
  ],

  disciplines: [
    {
      id: "build",
      index: "01 / 03",
      buttonLabel: "ML & Data",
      caption: "STRUCTURE",
      headline: "Give raw data structure.",
      description:
        "Leakage-free pipelines, SMOTE class balancing, and engineered features that lift real evaluation metrics.",
      ctaLabel: "Explore the models",
      ctaHref: "#work",
      steps: [
        "Clean & balance raw transaction and ranking data",
        "Engineer high-signal features without target leakage",
        "Validate strictly on holdout splits before shipping",
      ],
    },
    {
      id: "teach",
      index: "02 / 03",
      buttonLabel: "Agentic AI",
      caption: "RIPPLES",
      headline: "Let reasoning self-correct.",
      description:
        "Stateful LangGraph workflows, CUAD contract intelligence, and semantic chunk grading with cited fallbacks.",
      ctaLabel: "Inspect CRAG pipeline",
      ctaHref: "#work",
      steps: [
        "Retrieve dense semantic context from FAISS & ChromaDB",
        "Score chunk relevance and retrieval confidence",
        "Route conditionally to web fallback or grounded answer",
      ],
    },
    {
      id: "connect",
      index: "03 / 03",
      buttonLabel: "Vision & Edge",
      caption: "CONSTELLATION",
      headline: "Deploy at real-time speed.",
      description:
        "ONNX-accelerated YOLOv8 inspection with WebSocket PLC alerts and Prometheus observability.",
      ctaLabel: "See edge metrics",
      ctaHref: "#impact",
      steps: [
        "Optimize YOLOv8 detection weights via ONNX Runtime",
        "Stream low-latency defect bounding boxes over FastAPI",
        "Trigger PLC alerts and export Prometheus telemetry",
      ],
    },
  ] satisfies DisciplinePerspective[],

  about: {
    eyebrowLeft: "01 / THE PERSON BEHIND THE WORK",
    eyebrowRight: "A CONNECTED PERSPECTIVE",
    headingLine1: "Beyond the code.",
    headingLine2: "Intelligence is the point.",
    lead: "I connect machine learning, agentic AI, NLP, and full-stack engineering.",
    body: "I'm Mayank Joshi, a final-year B.Tech Data Science (AI/ML) student at Maharishi University of Information Technology, Noida (CGPA 8.7 / 10), with ML and Data Science internships at FlyRankAI and Zalima.",
    trio: "ENGINEERING MIND. RESEARCH INSTINCT. BUILDER'S AMBITION.",
  },

  education: {
    degree: "B.Tech — Data Science (AI/ML)",
    university: "Maharishi University of Information Technology, Noida",
    expectedGraduation: "2027",
    cgpa: "8.7 / 10",
    schooling: [
      "Class XII (CBSE) — SBV East Vinod Nagar, Delhi: 79% (2023)",
      "Class X (ICSE) — St. Antony School, Delhi: 73% (2021)",
    ],
    coursework: [
      "Machine Learning",
      "Deep Learning",
      "Natural Language Processing",
      "Statistics and Probability",
      "Algorithms and Data Structures",
    ],
  },

  journeyMilestones: [
    {
      year: "2021 – 2023",
      title: "Schooling in Delhi & transition to AI/ML.",
      detail:
        "Completed Class X (ICSE, 73%) at St. Antony School, Delhi in 2021 and Class XII (CBSE, 79%) at SBV East Vinod Nagar, Delhi in 2023 before beginning B.Tech Data Science (AI/ML) at Maharishi University of Information Technology, Noida.",
    },
    {
      year: "2024",
      title: "National & collegiate hackathons.",
      detail:
        "Built AgriVision (CNN-based crop disease detection and yield prediction platform) for Smart India Hackathon 2024, and an AI chatbot with custom session & memory management at College Hackathon 2024.",
    },
    {
      year: "2025",
      title: "Production AI/ML & Agentic RAG systems.",
      detail:
        "Shipped the CRAG-Based Document Q&A System (LangGraph, FAISS, ChromaDB) and Financial Fraud Detection System (94% ROC-AUC, 89% minority recall) deployed on Render via FastAPI, React, and Docker.",
    },
    {
      year: "2026",
      title: "Two internships: FlyRankAI & Zalima.",
      detail:
        "ML Intern at FlyRankAI (Jul–Oct 2026: 0.24 → 0.74 Precision@50 across ~30K pages) and Data Scientist Intern at Zalima (Aug–Oct 2026: 41-category CUAD NLP contract intelligence + YOLOv8/ONNX real-time defect detector at ~8.1 ms, 71.0% mAP@50).",
    },
    {
      year: "2027",
      title: "B.Tech Graduation & what comes next.",
      detail:
        "Graduating with 8.7 / 10 CGPA and open to AI/ML Engineering, Data Science, and Generative AI roles building reliable, measurable systems.",
    },
  ] satisfies JourneyMilestone[],

  contact: {
    email: "joshi.mayank00523@gmail.com",
    phone: "+91 9315253811",
    github: "https://github.com/Mayank12348487487",
    linkedin: "https://www.linkedin.com/in/mayank-joshi-97116b3b3/",
    instagram: {
      url: "https://www.instagram.com/m_a_yank_joshi/",
      placeholder: "https://www.instagram.com/m_a_yank_joshi/",
    },
    noteLine1:
      "AI/ML Engineering, Data Science, Agentic AI, or research collaborations.",
    noteLine2: "If our worlds overlap, I'd love to hear from you.",
  },

  footer: {
    copyright: "© 2026 MAYANK JOSHI",
    middleNote: "DESIGNED WITH CURIOSITY. BUILT WITH INTELLIGENCE.",
    locationNote: "DELHI, INDIA ↗ THE WORLD",
  },
} as const;
