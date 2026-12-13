export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location?: string;
  description: string;
  responsibilities: string[];
  highlights?: { label: string; value: string }[];
  technologies?: string[];
  visible: boolean;
}

export const experienceHeading = "Building. Learning. Shipping.";

export const experienceData: ExperienceItem[] = [
  {
    id: "flyrankai-ml-intern",
    role: "ML INTERN",
    company: "FlyRankAI",
    period: "Jul 2026 – Oct 2026",
    description:
      "Built an end-to-end ML data pipeline for search ranking and content discoverability, covering data preprocessing, feature engineering, modeling, and evaluation.",
    responsibilities: [
      "Trained Logistic Regression, Decision Tree, and Random Forest classifiers in Python on ~30K anonymized pages to prioritize content for review.",
      "Improved Precision@50 from 0.24 to 0.74 (~3x) over the baseline using a client-holdout evaluation strategy.",
    ],
    highlights: [
      { label: "Precision@50", value: "0.24 → 0.74 (~3x)" },
      { label: "Dataset Scale", value: "~30K Pages" },
      { label: "Validation", value: "Client-Holdout" },
    ],
    technologies: [
      "Python",
      "Scikit-learn",
      "Logistic Regression",
      "Decision Tree",
      "Random Forest",
      "Feature Engineering",
    ],
    visible: true,
  },
  {
    id: "zalima-data-scientist-intern",
    role: "DATA SCIENTIST INTERN",
    company: "Zalima",
    period: "Aug 2026 – Oct 2026",
    description:
      "Built an NLP-based contract-intelligence platform and a real-time computer vision defect inspection system using FastAPI, ONNX Runtime, Docker, and Prometheus.",
    responsibilities: [
      "Built an NLP-based contract-intelligence platform (FastAPI) that ingests PDF, DOCX, and scanned contracts, extracts legal entities, and classifies clauses across all 41 CUAD categories.",
      "Designed a 0–100 risk-scoring engine, TF-IDF clause search with cited Q&A, and redline comparison; 40 pytest tests, Dockerized.",
      "Built a real-time defect detector (YOLOv8, ONNX Runtime): ~8.1 ms GPU latency, 71.0% mAP@50 across 6 classes.",
      "Added FastAPI REST/WebSocket APIs for PLC signaling, Prometheus monitoring, and Docker Compose orchestration.",
    ],
    highlights: [
      { label: "CUAD NLP", value: "41 Categories" },
      { label: "GPU Latency", value: "~8.1 ms · 71.0% mAP@50" },
      { label: "Test Suite", value: "40 Pytest · Dockerized" },
    ],
    technologies: [
      "FastAPI",
      "NLP",
      "TF-IDF",
      "YOLOv8",
      "ONNX Runtime",
      "WebSockets",
      "Prometheus",
      "Docker Compose",
      "pytest",
    ],
    visible: true,
  },
];
