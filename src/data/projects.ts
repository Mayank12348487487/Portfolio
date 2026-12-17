export type ProjectVisualType = "crag" | "contract" | "fraud" | "defect";

export interface ArchitectureStage {
  step: string;
  title: string;
  detail: string;
}

export interface ProjectOutcome {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  summary: string;
  technologies: string[];
  keyImplementation: string[];
  problemStatement: string;
  approach: string;
  architecture: ArchitectureStage[];
  outcomes: ProjectOutcome[];
  liveDemoUrl?: string;
  liveSlug?: string;
  githubUrl: string;
  repoSlug: string;
  visualType: ProjectVisualType;
  accent: "cyan" | "magenta" | "purple";
}

export const projectsData: ProjectItem[] = [
  {
    id: "crag-document-qa",
    number: "01",
    title: "CRAG-BASED DOCUMENT Q&A SYSTEM",
    category: "Agentic AI / Corrective RAG / Multi-Agent Systems",
    summary:
      "A Corrective Retrieval-Augmented Generation (CRAG) multi-document Q&A platform with short- and long-term MongoDB memory, MetaLLAMA synthesis, and conditional web-search fallback.",
    technologies: [
      "LangGraph",
      "LangChain",
      "MetaLLAMA",
      "FAISS",
      "ChromaDB",
      "MongoDB",
      "FastAPI",
      "React (Vite)",
    ],
    keyImplementation: [
      "Built a Retriever → Validator → Corrector → Generator pipeline using LangGraph.",
      "Integrated short-term and long-term conversational memory backed by MongoDB.",
      "Implemented semantic chunk scoring and retrieval confidence validation.",
      "Added conditional routing to trigger automated web-search fallback on low-confidence retrieval.",
      "Supported multi-document ingestion across a FastAPI backend and React (Vite) frontend.",
    ],
    problemStatement:
      "Standard RAG pipelines blindly pass low-relevance or stale retrieved chunks to an LLM, causing confident hallucinations whenever local documents lack coverage.",
    approach:
      "Architected a stateful Corrective RAG graph in LangGraph (`Retriever → Validator → Corrector → Generator`) paired with MongoDB short- and long-term memory so only validated context reaches MetaLLAMA synthesis, falling back to corrective retrieval when scores drop.",
    architecture: [
      {
        step: "01",
        title: "Multi-Doc Ingestion",
        detail:
          "Documents are parsed, embedded, and indexed across FAISS / ChromaDB vector stores alongside MongoDB session & long-term memory.",
      },
      {
        step: "02",
        title: "Retriever Node",
        detail:
          "Dense similarity search retrieves candidate multi-document context segments for the user query.",
      },
      {
        step: "03",
        title: "Validator Node",
        detail:
          "Semantic chunk scoring evaluates retrieval confidence and filters irrelevant passages.",
      },
      {
        step: "04",
        title: "Corrector & Fallback",
        detail:
          "Low-confidence queries route conditionally through query rewriting and corrective web-search fallback.",
      },
      {
        step: "05",
        title: "Generator & Delivery",
        detail:
          "MetaLLAMA synthesizes grounded multi-turn responses served via FastAPI to a React (Vite) UI.",
      },
    ],
    outcomes: [
      { label: "Pipeline", value: "Retriever → Validator → Corrector" },
      { label: "Memory Layer", value: "Short + Long (MongoDB)" },
      { label: "LLM Engine", value: "MetaLLAMA + LangGraph" },
      { label: "Stack", value: "FastAPI + React (Vite)" },
    ],
    liveDemoUrl: "https://crag-system-pdf.onrender.com",
    liveSlug: "crag-system-pdf.onrender.com",
    githubUrl: "https://github.com/Mayank12348487487/CRAG_SYSTEM",
    repoSlug: "github.com/Mayank12348487487/CRAG_SYSTEM",
    visualType: "crag",
    accent: "cyan",
  },
  {
    id: "contract-intelligence-nlp",
    number: "02",
    title: "AI-POWERED CONTRACT INTELLIGENCE & RISK SCORING",
    category: "Legal NLP / CUAD 41 Categories / Risk Intelligence",
    summary:
      "An NLP contract-review platform that ingests PDF, DOCX, TXT, and OCR scans, extracts legal entities, classifies clauses across all 41 CUAD categories, and computes a 4-pillar Risk Score (0–100).",
    technologies: [
      "Python",
      "FastAPI",
      "TF-IDF + Cosine",
      "Legal NER",
      "CUAD 41 Taxonomy",
      "Docker",
      "pytest (40/40)",
    ],
    keyImplementation: [
      "Built multi-format ingestion (pypdf, python-docx, TXT, and OCR fallback) with structural clause segmentation and offset tracking.",
      "Classified clauses across all 41 CUAD categories using pure-Python FastTFIDFVectorizer (unigrams + bigrams) combined with regex & domain phrase triggers (>= 0.30 confidence).",
      "Implemented Legal NER extracting contracting parties, effective/expiration dates, 45+ governing law jurisdictions, liability caps, Net payment terms, and notice windows.",
      "Engineered a 0–100 Risk Scoring Engine across 4 pillars (Missing Protections, Unfavorable Anomalies, Operational Lock-in, Ambiguity) with 4 risk tiers.",
      "Added semantic vector search, citation-grounded Q&A, side-by-side redline diffing, 1-click PDF/HTML/JSON audit exports, Dockerization, and 40/40 passing pytest tests.",
    ],
    problemStatement:
      "Manual legal contract review is slow and error-prone, while heavy external transformer APIs introduce cold-start latency, cost, and data-privacy concerns for confidential commercial agreements.",
    approach:
      "Built a self-contained, zero-cold-start hybrid NLP pipeline combining sparse TF-IDF cosine classification, contextual Legal NER, and a deterministic 4-pillar risk matrix exposed via FastAPI and Docker.",
    architecture: [
      {
        step: "01",
        title: "Multi-Format Ingestion",
        detail:
          "Parses PDF, DOCX, TXT, and scanned OCR documents with line/character offset mapping into structured clauses.",
      },
      {
        step: "02",
        title: "Hybrid CUAD Classifier",
        detail:
          "FastTFIDFVectorizer + sparse cosine similarity + domain triggers classify clauses across all 41 Atticus CUAD categories.",
      },
      {
        step: "03",
        title: "Legal NER Engine",
        detail:
          "Extracts contracting parties, dates, 45+ jurisdictions, liability caps, Net 30/60/90 terms, and notice periods.",
      },
      {
        step: "04",
        title: "4-Pillar Risk Scorer",
        detail:
          "Computes composite 0–100 risk score across missing protections, anomalies, operational lock-in, and ambiguity.",
      },
      {
        step: "05",
        title: "Q&A, Diff & Audit Export",
        detail:
          "Supports cited semantic Q&A, side-by-side redline comparison, and 1-click PDF/JSON reports (40/40 pytest passing).",
      },
    ],
    outcomes: [
      { label: "CUAD Coverage", value: "All 41 Categories" },
      { label: "Risk Matrix", value: "0–100 (4 Pillars)" },
      { label: "Test Suite", value: "40/40 Passing (6 Suites)" },
      { label: "Deployment", value: "FastAPI + Docker" },
    ],
    githubUrl:
      "https://github.com/Mayank12348487487/-AI-Powered-Contract-Intelligence-Risk-Scoring-",
    repoSlug:
      "github.com/Mayank12348487487/-AI-Powered-Contract-Intelligence-Risk-Scoring-",
    visualType: "contract",
    accent: "purple",
  },
  {
    id: "industrial-defect-detection",
    number: "03",
    title: "REAL-TIME INDUSTRIAL DEFECT DETECTION SYSTEM",
    category: "Computer Vision / Edge AI / Industrial Automation",
    summary:
      "An edge-optimized YOLOv8 + ONNX Runtime inspection system detecting 6 metal-surface defect classes at ~8.1 ms GPU latency (~123+ FPS on RTX 2050) and 71.0% mAP@50, with WebSocket PLC signaling and Prometheus telemetry.",
    technologies: [
      "YOLOv8",
      "ONNX Runtime",
      "OpenCV",
      "FastAPI",
      "WebSockets",
      "Prometheus",
      "Docker Compose",
      "pytest",
    ],
    keyImplementation: [
      "Trained and validated YOLOv8 on NEU Metal Surface Defects across 6 classes: Patches (92.1% AP@50), Pitted Surface (82.1%), Inclusion (76.1%), Scratches (73.1%), Rolled-in Scale (53.1%), and Crazing (49.6%).",
      "Achieved ~8.1 ms GPU inference latency and ~123+ FPS on RTX 2050 (vs ~119 ms / ~8.4 FPS on CPU), reaching 71.0% global mAP@50 (peak 71.5%) and 67.9% recall (+4.8% vs baseline).",
      "Implemented per-class F1-optimized confidence thresholds with live runtime updates via /api/config/thresholds.",
      "Built FastAPI MJPEG /video_feed, single & batch REST detection APIs, and RFC 4180 CSV / audit report exports.",
      "Integrated WebSocket /ws PLC coordinate broadcasting, Prometheus /metrics scraping, pytest tests, and Docker Compose orchestration.",
    ],
    problemStatement:
      "Automated manufacturing lines require sub-30 ms surface defect detection across subtle fault classes alongside deterministic PLC actuation and live observability on edge hardware.",
    approach:
      "Converted YOLOv8 weights to ONNX Runtime with per-class F1-calibrated confidence thresholds, paired OpenCV frame ingestion with FastAPI MJPEG/REST endpoints, and wired WebSocket PLC signaling plus Prometheus metrics in Docker Compose.",
    architecture: [
      {
        step: "01",
        title: "Dynamic Stream Ingestion",
        detail:
          "VideoStreamProcessor switches on the fly between webcam, validation directories, and uploaded images/videos.",
      },
      {
        step: "02",
        title: "ONNX YOLOv8 Engine",
        detail:
          "Runs hardware-accelerated CPU/CUDA inference at ~8.1 ms latency (~123+ FPS on RTX 2050) and 71.0% mAP@50.",
      },
      {
        step: "03",
        title: "F1 Threshold Calibration",
        detail:
          "Applies per-class tuned thresholds (0.22–0.50) adjustable dynamically via REST without server restart.",
      },
      {
        step: "04",
        title: "WebSocket PLC Signaling",
        detail:
          "Broadcasts bounding-box coordinates, confidence, and defect labels over /ws to simulated PLC sorters.",
      },
      {
        step: "05",
        title: "Prometheus & Docker",
        detail:
          "Exports /metrics for frame counts, class tallies, FPS, and uptime inside a multi-container Docker Compose stack.",
      },
    ],
    outcomes: [
      { label: "GPU Latency", value: "~8.1 ms (RTX 2050)" },
      { label: "Throughput", value: "~123+ FPS" },
      { label: "Global mAP@50", value: "71.0% (Peak 71.5%)" },
      { label: "Telemetry", value: "WS PLC + Prometheus" },
    ],
    githubUrl:
      "https://github.com/Mayank12348487487/Industrial_defect_system_zalima_internship",
    repoSlug:
      "github.com/Mayank12348487487/Industrial_defect_system_zalima_internship",
    visualType: "defect",
    accent: "cyan",
  },
  {
    id: "financial-fraud-detection",
    number: "04",
    title: "FINANCIAL FRAUD DETECTION SYSTEM",
    category: "Machine Learning / Supervised Learning / FinTech",
    summary:
      "A real-time financial transaction fraud scoring platform powered by a 12-feature XGBoost + SMOTE pipeline (94% ROC-AUC, 89% minority recall), FastAPI prediction API, and React (Vite) UI.",
    technologies: [
      "Python",
      "Scikit-learn",
      "XGBoost",
      "SMOTE",
      "FastAPI",
      "React (Vite)",
      "Framer Motion",
      "Recharts",
    ],
    keyImplementation: [
      "Processed a 284K-record financial transaction dataset (PaySim-style features) with SMOTE oversampling.",
      "Engineered server-side features inside FastAPI: balance_error (oldbalanceOrg - amount - newbalanceOrig) and amount_log (log1p(amount)) across a 12-feature vector.",
      "Tuned a custom 10% decision threshold (FRAUD_THRESHOLD = 0.1) to compensate for ~1% real-world fraud class imbalance.",
      "Lifted minority-class recall from 62% to 89% while achieving 94% ROC-AUC.",
      "Built an animated React (Vite) frontend featuring live StatsBar, 20-entry HistoryPanel, ResultCard fraud gauge, and ParticleField.",
    ],
    problemStatement:
      "Severe class imbalance (~1% fraud rate) causes standard classifiers and default 50% decision thresholds to miss most fraudulent transfers and cash-outs.",
    approach:
      "Computed balance_error and amount_log server-side in FastAPI, balanced training splits with SMOTE, tuned a 10% probability threshold on XGBoost, and paired the /predict endpoint with an interactive React (Vite) scoring dashboard.",
    architecture: [
      {
        step: "01",
        title: "Transaction Input",
        detail:
          "React (Vite) TransactionForm captures step, amount, origin/destination balances, and 4 one-hot transaction types.",
      },
      {
        step: "02",
        title: "Server-Side Features",
        detail:
          "FastAPI computes balance_error and amount_log internally to assemble the 12-feature inference vector.",
      },
      {
        step: "03",
        title: "SMOTE + XGBoost Model",
        detail:
          "Predicts fraud probability (0–100%), lifting minority-class recall from 62% to 89% at 94% ROC-AUC.",
      },
      {
        step: "04",
        title: "10% Threshold Gate",
        detail:
          "Applies calibrated FRAUD_THRESHOLD = 0.1 to flag high-risk transfers and cash-outs reliably.",
      },
      {
        step: "05",
        title: "Live Telemetry UI",
        detail:
          "Updates animated ResultCard verdict gauge, StatsBar counts, and a 20-transaction HistoryPanel.",
      },
    ],
    outcomes: [
      { label: "ROC-AUC", value: "94%" },
      { label: "Minority Recall", value: "62% → 89% (SMOTE)" },
      { label: "Feature Vector", value: "12 Features (Server)" },
      { label: "Decision Gate", value: "10% Threshold" },
    ],
    liveDemoUrl: "https://onlinefruaddetection.onrender.com",
    liveSlug: "onlinefruaddetection.onrender.com",
    githubUrl:
      "https://github.com/Mayank12348487487/Fraud_Detection_SuperVisedLearning",
    repoSlug:
      "github.com/Mayank12348487487/Fraud_Detection_SuperVisedLearning",
    visualType: "fraud",
    accent: "magenta",
  },
];
