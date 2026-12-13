"use client";

import { ArrowUpRight } from "lucide-react";
import { ProjectVisualType } from "@/data/projects";

export function ProjectVisual({
  type,
  domainLabel,
  footerLabel,
  badgeText,
  featured = false,
}: {
  type: ProjectVisualType;
  domainLabel: string;
  footerLabel: string;
  badgeText?: string;
  featured?: boolean;
}) {
  return (
    <div className="group relative overflow-hidden border border-[var(--line)] bg-[#0b0b0b]">
      {/* Browser Top Chrome Bar */}
      <div className="flex items-center justify-between border-b border-[var(--line)] bg-[#11100f] px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#4a4743]" />
          <span className="h-2 w-2 rounded-full bg-[#4a4743]" />
          <span className="h-2 w-2 rounded-full bg-[#4a4743]" />
        </div>
        <span className="truncate px-3 font-mono-label text-[9px] text-[#aaa9a4]">
          {domainLabel}
        </span>
        <ArrowUpRight className="h-3 w-3 shrink-0 text-[#9d9d9d]" />
      </div>

      {/* Main Dark Editorial Preview Canvas */}
      <div
        className={`relative overflow-hidden bg-[#080808] p-6 ${
          featured ? "min-h-[260px] sm:min-h-[320px]" : "min-h-[220px]"
        }`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_25%,rgba(255,140,89,0.12),transparent_58%)]"
        />

        {type === "crag" && (
          <div className="relative z-10 flex h-full flex-col justify-between gap-6">
            <div className="text-center">
              <span className="font-mono-label text-[8px] text-[#ff8c59]">
                LANGGRAPH · METALLAMA · MONGODB MEMORY · FAISS
              </span>
              <h4 className="font-display mt-2 text-2xl leading-tight text-[#f1eee8] sm:text-3xl">
                Retriever → Validator → Corrector
                <br />
                <em className="serif-em text-[#ff8c59]">
                  Corrective RAG Architecture
                </em>
              </h4>
            </div>

            <svg
              viewBox="0 0 460 130"
              className="mx-auto w-full max-w-[440px]"
              role="img"
              aria-label="CRAG Retriever, Validator, Corrector, and Generator pipeline"
            >
              <path
                d="M 58 65 L 155 65 L 255 65"
                stroke="#f1eee8"
                strokeOpacity="0.35"
                strokeDasharray="4 4"
                strokeWidth="1.5"
                fill="none"
              />
              <path
                d="M 295 65 L 392 32"
                stroke="#f1eee8"
                strokeOpacity="0.7"
                strokeWidth="1.5"
                fill="none"
              />
              <path
                d="M 275 84 L 275 104 L 392 104"
                stroke="#ff8c59"
                strokeWidth="1.5"
                strokeDasharray="4 4"
                fill="none"
              />
              <circle r="3.5" fill="#ff8c59">
                <animateMotion
                  dur="3s"
                  repeatCount="indefinite"
                  path="M 58 65 L 155 65 L 255 65 L 392 32"
                />
              </circle>

              {[
                { x: 10, y: 45, t: "RETRIEVER", s: "Multi-Doc" },
                { x: 115, y: 45, t: "MEMORY", s: "MongoDB" },
                { x: 225, y: 45, t: "VALIDATOR", s: "Chunk Score", accent: true },
              ].map((n) => (
                <g key={n.t} transform={`translate(${n.x}, ${n.y})`}>
                  <rect
                    width="82"
                    height="40"
                    fill="#101010"
                    stroke={n.accent ? "#ff8c59" : "#f1eee8"}
                    strokeOpacity={n.accent ? 0.8 : 0.25}
                  />
                  <text
                    x="41"
                    y="18"
                    textAnchor="middle"
                    fill={n.accent ? "#ff8c59" : "#f1eee8"}
                    fontSize="8.5"
                    fontFamily="monospace"
                  >
                    {n.t}
                  </text>
                  <text
                    x="41"
                    y="31"
                    textAnchor="middle"
                    fill="#9d9d9d"
                    fontSize="8"
                    fontFamily="monospace"
                  >
                    {n.s}
                  </text>
                </g>
              ))}

              <g transform="translate(348, 12)">
                <rect width="102" height="36" fill="#101010" stroke="#f1eee8" strokeOpacity="0.35" />
                <text x="51" y="16" textAnchor="middle" fill="#f1eee8" fontSize="8.5" fontFamily="monospace">
                  GENERATOR
                </text>
                <text x="51" y="28" textAnchor="middle" fill="#9d9d9d" fontSize="7.5" fontFamily="monospace">
                  MetaLLAMA
                </text>
              </g>

              <g transform="translate(348, 86)">
                <rect width="102" height="36" fill="#101010" stroke="#ff8c59" strokeOpacity="0.7" />
                <text x="51" y="16" textAnchor="middle" fill="#ff8c59" fontSize="8.5" fontFamily="monospace">
                  CORRECTOR
                </text>
                <text x="51" y="28" textAnchor="middle" fill="#9d9d9d" fontSize="7.5" fontFamily="monospace">
                  Web Fallback
                </text>
              </g>
            </svg>
          </div>
        )}

        {type === "contract" && (
          <div className="relative z-10 flex h-full flex-col justify-between gap-5">
            <div className="flex items-baseline justify-between border-b border-[var(--line)] pb-3">
              <span className="font-mono-label text-[8px] text-[#ff8c59]">
                CUAD 41 CATEGORIES · LEGAL NER · 40/40 TESTS
              </span>
              <span className="font-display text-2xl text-[#f1eee8]">
                0–100 <span className="text-[#ff8c59]">Risk Matrix</span>
              </span>
            </div>

            <div className="grid grid-cols-12 items-center gap-4">
              {/* Risk Score Gauge */}
              <div className="col-span-5 flex flex-col items-center justify-center border border-[var(--line)] bg-[#050505] p-3">
                <svg viewBox="0 0 120 75" className="w-28">
                  <path
                    d="M 15 65 A 45 45 0 0 1 105 65"
                    fill="none"
                    stroke="#242220"
                    strokeWidth="7"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 15 65 A 45 45 0 0 1 92 31"
                    fill="none"
                    stroke="#ff8c59"
                    strokeWidth="7"
                    strokeLinecap="round"
                  />
                  <text
                    x="60"
                    y="58"
                    textAnchor="middle"
                    fill="#f1eee8"
                    fontSize="16"
                    fontFamily="Georgia, serif"
                  >
                    88/100
                  </text>
                  <text
                    x="60"
                    y="70"
                    textAnchor="middle"
                    fill="#ff8c59"
                    fontSize="6.5"
                    fontFamily="monospace"
                  >
                    CRITICAL TIER
                  </text>
                </svg>
              </div>

              {/* 4-Pillar Breakdown */}
              <div className="col-span-7 space-y-2">
                {[
                  { label: "MISSING PROTECTIONS", val: "0–35", pct: "78%" },
                  { label: "HIGH-RISK ANOMALIES", val: "0–35", pct: "88%" },
                  { label: "OPERATIONAL LOCK-IN", val: "0–20", pct: "62%" },
                  { label: "AMBIGUITY PENALTIES", val: "0–10", pct: "45%" },
                ].map((p) => (
                  <div key={p.label}>
                    <div className="flex justify-between font-mono-label text-[7.5px] text-[#9d9d9d]">
                      <span>{p.label}</span>
                      <span className="text-[#f1eee8]">{p.val}</span>
                    </div>
                    <div className="mt-1 h-1 bg-[#1e1d1b]">
                      <div
                        className="h-full bg-[#ff8c59]"
                        style={{ width: p.pct }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {type === "fraud" && (
          <div className="relative z-10 flex h-full flex-col justify-between gap-5">
            <div className="flex items-baseline justify-between border-b border-[var(--line)] pb-3">
              <span className="font-mono-label text-[8px] text-[#ff8c59]">
                12 FEATURES · 10% THRESHOLD · SMOTE + XGBOOST
              </span>
              <span className="font-display text-2xl text-[#f1eee8]">
                94<span className="text-[#ff8c59]">%</span> ROC-AUC
              </span>
            </div>

            <div className="grid grid-cols-12 items-end gap-4">
              <div className="col-span-7">
                <svg viewBox="0 0 210 95" className="h-24 w-full">
                  <line x1="12" y1="84" x2="198" y2="84" stroke="#f1eee8" strokeOpacity="0.18" />
                  <line x1="12" y1="10" x2="12" y2="84" stroke="#f1eee8" strokeOpacity="0.18" />
                  <line
                    x1="12"
                    y1="84"
                    x2="198"
                    y2="12"
                    stroke="#f1eee8"
                    strokeOpacity="0.22"
                    strokeDasharray="3 3"
                  />
                  <path
                    d="M 12 84 C 18 28, 42 15, 198 12"
                    fill="none"
                    stroke="#ff8c59"
                    strokeWidth="2.2"
                  />
                  <circle cx="42" cy="21" r="3.5" fill="#f1eee8" />
                </svg>
              </div>
              <div className="col-span-5 space-y-2.5 pb-1">
                <div>
                  <div className="flex justify-between font-mono-label text-[8px] text-[#9d9d9d]">
                    <span>BASELINE</span>
                    <span>62%</span>
                  </div>
                  <div className="mt-1 h-1 bg-[#222]">
                    <div className="h-full w-[62%] bg-[#8b857e]" />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between font-mono-label text-[8px] text-[#ff8c59]">
                    <span>SMOTE</span>
                    <span>89%</span>
                  </div>
                  <div className="mt-1 h-1 bg-[#222]">
                    <div className="h-full w-[89%] bg-[#ff8c59]" />
                  </div>
                </div>
                <div className="pt-1 font-mono-label text-[7.5px] text-[#9d9d9d]">
                  balance_error · amount_log
                </div>
              </div>
            </div>
          </div>
        )}

        {type === "defect" && (
          <div className="relative z-10 flex h-full flex-col justify-between gap-5">
            <div className="flex items-baseline justify-between border-b border-[var(--line)] pb-3">
              <span className="font-mono-label text-[8px] text-[#ff8c59]">
                YOLOv8 + ONNX · NEU-DET 6 CLASSES
              </span>
              <span className="font-display text-2xl text-[#f1eee8]">
                ~8.1<span className="text-[#ff8c59]">ms</span> · ~123+ FPS
              </span>
            </div>

            <div className="relative h-24 w-full border border-[var(--line)] bg-[#050505] p-3">
              <div className="absolute inset-0 opacity-20 bg-[repeating-linear-gradient(90deg,transparent,transparent_14px,rgba(241,238,232,0.08)_15px)]" />
              <div className="absolute top-5 left-5 h-10 w-24 border border-[#ff8c59] bg-[#ff8c59]/10">
                <span className="absolute -top-3.5 left-0 bg-[#ff8c59] px-1 font-mono-label text-[7px] text-[#030303]">
                  PATCHES · 92.1%
                </span>
              </div>
              <div className="absolute right-6 bottom-3 h-10 w-28 border border-[#f1eee8]/70 bg-[#f1eee8]/5">
                <span className="absolute -top-3.5 left-0 bg-[#f1eee8] px-1 font-mono-label text-[7px] text-[#030303]">
                  PITTED · 82.1%
                </span>
              </div>
              <div className="absolute bottom-2 left-3 font-mono-label text-[7.5px] text-[#9d9d9d]">
                71.0% mAP@50 (PEAK 71.5%) · WS PLC + PROMETHEUS
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Bar inside Frame */}
      <div className="flex items-center justify-between border-t border-[var(--line)] bg-[#0b0b0b] px-4 py-3">
        <span className="font-mono-label text-[8px] text-[#9d9d9d]">
          {footerLabel}
        </span>
        {badgeText && (
          <span className="font-mono-label text-[8px] text-[#8b857e]">
            {badgeText}
          </span>
        )}
      </div>
    </div>
  );
}
