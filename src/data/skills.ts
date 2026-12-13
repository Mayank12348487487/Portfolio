export interface SkillCategory {
  id: string;
  code: string;
  title: string;
  shortTitle: string;
  accent: "cyan" | "magenta" | "purple";
  description: string;
  skills: string[];
}

export const skillsHeading = "My Technical Arsenal.";

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    code: "01",
    title: "PROGRAMMING LANGUAGES",
    shortTitle: "Languages",
    accent: "cyan",
    description: "Core languages for ML systems, APIs, and interactive frontends.",
    skills: ["Python", "SQL", "Java", "JavaScript"],
  },
  {
    id: "agentic-ai",
    code: "02",
    title: "AGENTIC AI & LLMs",
    shortTitle: "Agentic AI & LLMs",
    accent: "magenta",
    description:
      "Multi-agent orchestration, corrective retrieval, and structured reasoning.",
    skills: [
      "LangGraph",
      "LangChain",
      "Multi-Agent Workflows",
      "RAG",
      "CRAG",
      "LLMs",
      "Prompt Engineering",
    ],
  },
  {
    id: "ml-dl",
    code: "03",
    title: "MACHINE LEARNING & DEEP LEARNING",
    shortTitle: "ML & Deep Learning",
    accent: "purple",
    description:
      "Classical ML, gradient boosting, imbalanced learning, and real-time vision.",
    skills: [
      "Scikit-learn",
      "XGBoost",
      "TensorFlow",
      "CNNs",
      "Transfer Learning",
      "Regression",
      "Classification",
      "SMOTE",
      "YOLOv8",
      "OpenCV",
    ],
  },
  {
    id: "backend-deployment",
    code: "04",
    title: "BACKEND & DEPLOYMENT",
    shortTitle: "Backend & Cloud",
    accent: "cyan",
    description:
      "Production inference services, containerization, and reproducible delivery.",
    skills: ["FastAPI", "REST APIs", "Docker", "Render", "Git", "GitHub"],
  },
  {
    id: "data-databases",
    code: "05",
    title: "DATA PROCESSING & DATABASES",
    shortTitle: "Data & DBs",
    accent: "magenta",
    description:
      "Data pipelines, signal synthesis, statistical exploration, and persistence.",
    skills: [
      "Pandas",
      "NumPy",
      "Data Preprocessing",
      "Feature Engineering",
      "Exploratory Data Analysis (EDA)",
      "MongoDB",
    ],
  },
  {
    id: "frontend-viz",
    code: "06",
    title: "FRONTEND & VISUALIZATION",
    shortTitle: "Frontend & Viz",
    accent: "purple",
    description:
      "Interactive product interfaces and analytical storytelling dashboards.",
    skills: ["React", "Power BI", "Tableau", "Matplotlib", "Seaborn"],
  },
];
