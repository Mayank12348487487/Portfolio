"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import { skillCategories } from "@/data/skills";
import { useMotionPreference } from "@/components/MotionContext";
import {
  RevealBlock,
  RevealLine,
  SectionLabel,
  SignalText,
} from "@/components/MotionPrimitives";

const CATEGORY_FLOWS: Record<string, [string, string, string]> = {
  languages: [
    "Write clean algorithmic & data foundations",
    "Model pipelines in Python & SQL",
    "Deliver interactive interfaces in JavaScript",
  ],
  "agentic-ai": [
    "Chunk & embed documents for semantic recall",
    "Score relevance inside LangGraph state nodes",
    "Route low-confidence queries to web fallback",
  ],
  "ml-dl": [
    "Balance skewed classes with SMOTE",
    "Train boosted trees, CNNs & YOLOv8 detectors",
    "Optimize edge inference with ONNX Runtime",
  ],
  "backend-deployment": [
    "Expose low-latency inference via FastAPI",
    "Package reproducible environments in Docker",
    "Ship live services on Render & GitHub",
  ],
  "data-databases": [
    "Clean raw high-volume datasets safely",
    "Synthesize signals like balance_error & amount_log",
    "Persist document & metadata layers in MongoDB",
  ],
  "frontend-viz": [
    "Build responsive product UIs with React",
    "Visualize evaluation curves with Matplotlib & Seaborn",
    "Communicate business insights in Power BI & Tableau",
  ],
};

export function Skills() {
  const [openId, setOpenId] = useState<string>(skillCategories[1].id);
  const { motionEnabled } = useMotionPreference();

  const activeCategory =
    skillCategories.find((c) => c.id === openId) ?? skillCategories[0];
  const steps = CATEGORY_FLOWS[activeCategory.id] ?? [
    "Understand the data signal",
    "Architect the intelligent pipeline",
    "Deploy measurable systems",
  ];

  return (
    <section id="skills" className="chapter border-t border-[var(--line)]">
      <SectionLabel
        left="03 / TECHNICAL ARSENAL"
        right="DEPTH MEETS ARCHITECTURE"
      />

      <div className="mt-14 grid grid-cols-1 gap-14 lg:grid-cols-[0.88fr_1.12fr] lg:gap-16">
        {/* Left: Sticky Editorial Heading + Live-Animated 3-Step Vertical Flow */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="font-display text-[clamp(46px,5.2vw,84px)] leading-[1.03] tracking-[-0.035em] text-[#f1eee8]">
            <RevealLine>How I build.</RevealLine>
            <RevealLine delay={0.1}>
              <em className="serif-em">From data to deploy.</em>
            </RevealLine>
          </h2>

          <p className="mt-6 text-[15px] text-[#aaa9a4]">
            Choose a capability. Follow the pipeline.
          </p>

          <div className="mt-8 border-t border-[var(--line)] pt-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory.id}
                initial={motionEnabled ? { opacity: 0, y: 10 } : false}
                animate={{ opacity: 1, y: 0 }}
                exit={motionEnabled ? { opacity: 0, y: -8 } : undefined}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="font-mono-label text-[9px] text-[#ff8c59]">
                  {activeCategory.code} / {activeCategory.title}
                </p>

                <div className="relative mt-6 space-y-6 pl-10">
                  <div
                    aria-hidden="true"
                    className="absolute top-3 bottom-3 left-[13px] w-px bg-[var(--line)]"
                  />
                  {steps.map((stepText, idx) => (
                    <motion.div
                      key={stepText}
                      initial={motionEnabled ? { opacity: 0, x: -6 } : false}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.25, delay: idx * 0.06 }}
                      className="relative flex items-center"
                    >
                      <span className="absolute -left-10 flex h-7 w-7 items-center justify-center rounded-full border border-[#5f503e] bg-[#030303] font-mono-label text-[8px] text-[#e5cbb0]">
                        0{idx + 1}
                      </span>
                      <span className="font-display text-[22px] leading-snug text-[#f1eee8] sm:text-[25px]">
                        {stepText}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-8">
              <a
                href="#work"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById("work")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="text-link group"
              >
                <SignalText text="Explore the deployed systems" />
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Right: Interactive 6-Category Accordion */}
        <RevealBlock className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
          {skillCategories.map((category) => {
            const isOpen = openId === category.id;
            return (
              <div key={category.id} className="py-6">
                <p className="font-mono-label text-[9px] text-[#9d9d9d]">
                  {category.code} / {category.title}
                </p>

                <h3 className="mt-2">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(category.id)}
                    className="flex w-full items-center justify-between gap-4 text-left"
                  >
                    <span className="font-display text-[28px] leading-[1.12] tracking-[-0.02em] text-[#f1eee8] transition-colors hover:text-[#ff8c59] sm:text-[34px]">
                      {category.shortTitle}.
                    </span>
                    {isOpen ? (
                      <Minus className="h-4 w-4 shrink-0 text-[#f1eee8]" />
                    ) : (
                      <Plus className="h-4 w-4 shrink-0 text-[#aaa9a4]" />
                    )}
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={motionEnabled ? { height: 0, opacity: 0 } : false}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={motionEnabled ? { height: 0, opacity: 0 } : undefined}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pt-4">
                        <p className="max-w-xl text-[14px] leading-[1.7] text-[#aaa9a4]">
                          {category.description}
                        </p>

                        <div className="mt-5 border-l-2 border-[#ff8c59] pl-4 text-[14px] leading-[1.8] text-[#f1eee8]">
                          {category.skills.join(" · ")}
                        </div>

                        <div className="mt-4">
                          <a
                            href="#work"
                            onClick={(e) => {
                              e.preventDefault();
                              document
                                .getElementById("work")
                                ?.scrollIntoView({ behavior: "smooth" });
                            }}
                            className="font-mono-label inline-flex items-center gap-1.5 border-b border-[var(--line)] pb-1 text-[9px] text-[#aaa9a4] transition-colors hover:border-[#ff8c59] hover:text-[#ff8c59]"
                          >
                            <SignalText text="See applied in projects" />
                            <ArrowUpRight className="h-3 w-3" />
                          </a>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </RevealBlock>
      </div>
    </section>
  );
}
