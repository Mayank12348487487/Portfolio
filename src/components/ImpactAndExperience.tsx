"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { experienceData } from "@/data/experience";
import { profileData } from "@/data/profile";
import { DisciplineWidget } from "@/components/DisciplineWidget";
import { useMotionPreference } from "@/components/MotionContext";
import {
  CountUpNumber,
  RevealBlock,
  RevealLine,
  SectionLabel,
  SignalText,
} from "@/components/MotionPrimitives";

export function ImpactAndExperience() {
  const visibleExperiences = experienceData.filter((e) => e.visible);
  const { motionEnabled } = useMotionPreference();
  const timelineWrapRef = useRef<HTMLDivElement>(null);
  const timelineLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!motionEnabled || !timelineWrapRef.current || !timelineLineRef.current)
      return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        timelineLineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: timelineWrapRef.current,
            start: "top 75%",
            end: "bottom 75%",
            scrub: 0.6,
          },
        }
      );
    }, timelineWrapRef);

    return () => ctx.revert();
  }, [motionEnabled]);

  return (
    <section id="impact" className="chapter border-t border-[var(--line)]">
      <SectionLabel
        left="04 / THE WORK, MULTIPLIED"
        right="METRICS. PIPELINES. PRODUCTION."
      />

      {/* Split Editorial Header */}
      <div className="mt-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <h2 className="font-display text-[clamp(46px,5.5vw,88px)] leading-[1.03] tracking-[-0.035em] text-[#f1eee8]">
          <RevealLine>Reach is a number.</RevealLine>
          <RevealLine delay={0.1}>
            <em className="serif-em">Impact is measurable.</em>
          </RevealLine>
        </h2>

        <RevealBlock delay={0.14}>
          <p className="max-w-[330px] text-[14px] leading-[1.7] text-[#aaa9a4] lg:text-right">
            Every model, dataset, and pipeline
            <br />
            is validated against real-world constraints.
          </p>
        </RevealBlock>
      </div>

      {/* Giant Hero Stat Row */}
      <div className="mt-14 grid grid-cols-1 items-center gap-8 border-b border-[var(--line)] pb-14 lg:grid-cols-12">
        <RevealBlock className="lg:col-span-7">
          <div className="font-display text-[clamp(84px,15vw,230px)] leading-[0.88] tracking-[-0.04em] text-[#f1eee8]">
            <CountUpNumber target={94} />
            <span className="text-[#ff8c59]">%</span>
          </div>
        </RevealBlock>

        <RevealBlock delay={0.1} className="lg:col-span-5">
          <h3 className="font-display text-[clamp(30px,3vw,44px)] leading-[1.08] text-[#f1eee8]">
            <RevealLine>ROC-AUC achieved.</RevealLine>
            <RevealLine delay={0.08}>Fraud signal captured.</RevealLine>
          </h3>
          <p className="mt-4 text-[14px] leading-[1.75] text-[#aaa9a4]">
            Across 284K financial transactions using engineered{" "}
            <code className="font-mono text-xs text-[#f1eee8]">
              balance_error
            </code>{" "}
            and{" "}
            <code className="font-mono text-xs text-[#f1eee8]">amount_log</code>{" "}
            features, SMOTE oversampling, and an XGBoost pipeline deployed on
            Docker and Render.
          </p>
          <div className="mt-6">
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
              <SignalText text="Inspect the deployed pipelines" />
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </RevealBlock>
      </div>

      {/* 3-Col Sub-Stats Row */}
      <div className="grid grid-cols-1 gap-10 border-b border-[var(--line)] py-12 md:grid-cols-3">
        <RevealBlock delay={0}>
          <div className="font-display text-[clamp(56px,6vw,92px)] leading-none text-[#f1eee8]">
            <CountUpNumber target={89} />
            <span className="text-[#ff8c59]">%</span>
          </div>
          <p className="mt-4 text-[15px] font-medium text-[#f1eee8]">
            Minority-class recall after SMOTE
          </p>
          <p className="mt-1.5 text-[13px] leading-[1.65] text-[#aaa9a4]">
            Lifted from 62% baseline to 89% recall on imbalanced fraud records.
          </p>
        </RevealBlock>

        <RevealBlock delay={0.1}>
          <div className="font-display text-[clamp(56px,6vw,92px)] leading-none text-[#f1eee8]">
            ~123<span className="text-[#ff8c59]">+</span>
          </div>
          <p className="mt-4 text-[15px] font-medium text-[#f1eee8]">
            FPS on RTX 2050 (~8.1 ms GPU latency)
          </p>
          <p className="mt-1.5 text-[13px] leading-[1.65] text-[#aaa9a4]">
            YOLOv8 + ONNX Runtime across 6 defect classes at 71.0% mAP@50 (Peak 71.5%).
          </p>
        </RevealBlock>

        <RevealBlock
          delay={0.16}
          className="border-t border-[var(--line)] pt-6 md:border-t-0 md:border-l md:pt-0 md:pl-8"
        >
          <span className="font-mono-label text-[9px] text-[#9d9d9d]">
            THE COMMON THREAD
          </span>
          <p className="font-display mt-3 text-[clamp(26px,2.4vw,34px)] leading-[1.15] text-[#f1eee8]">
            <RevealLine>Build something useful.</RevealLine>
            <RevealLine delay={0.08}>Measure every signal.</RevealLine>
            <RevealLine delay={0.16}>
              <em className="serif-em text-[#ff8c59]">Ship it reliably.</em>
            </RevealLine>
          </p>
        </RevealBlock>
      </div>

      {/* Experience & Engineering Timeline (#experience) */}
      <div
        id="experience"
        className="mt-16 grid grid-cols-1 gap-12 border-b border-[var(--line)] pb-16 lg:grid-cols-12"
      >
        <div className="lg:col-span-6">
          <span className="font-mono-label text-[9px] text-[#9d9d9d]">
            EXPERIENCE / BUILDING. LEARNING. SHIPPING.
          </span>
          <h3 className="font-display mt-4 text-[clamp(38px,4vw,60px)] leading-[1.04] tracking-[-0.03em] text-[#f1eee8]">
            <RevealLine>From raw data.</RevealLine>
            <RevealLine delay={0.1}>
              <em className="serif-em">To measurable lift.</em>
            </RevealLine>
          </h3>

          {visibleExperiences.map((exp) => (
            <RevealBlock key={exp.id} delay={0.1} className="mt-7 max-w-[540px] border-t border-[var(--line)] pt-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="text-[15px] font-medium text-[#f1eee8]">
                  {exp.role} — {exp.company}
                </p>
                <span className="font-mono-label text-[9px] text-[#ff8c59]">
                  {exp.period}
                </span>
              </div>
              <p className="mt-2 text-[14px] leading-[1.7] text-[#aaa9a4]">
                {exp.description}
              </p>

              <ul className="mt-3 space-y-1.5 text-[13px] text-[#aaa9a4]">
                {exp.responsibilities.map((r) => (
                  <li key={r} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1 w-1 shrink-0 bg-[#ff8c59]" />
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </RevealBlock>
          ))}

          <div className="mt-7">
            <a
              href={profileData.resumePath}
              download={profileData.resumeFileName}
              className="text-link group"
            >
              <SignalText text="Download full resume" />
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>

        {/* Vertical Square-Node Timeline with GSAP ScrollTrigger line draw */}
        <div ref={timelineWrapRef} className="lg:col-span-6">
          <div className="relative space-y-10 pl-8">
            <div
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-[5px] w-px bg-[var(--line)]"
            />
            <div
              ref={timelineLineRef}
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-[5px] w-px origin-top bg-[#ff8c59]"
            />

            {visibleExperiences.map((exp) => (
              <RevealBlock key={exp.id} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute top-1.5 -left-8 h-2.5 w-2.5 border border-[#ff8c59] bg-[#030303]"
                />
                <span className="font-mono-label text-[9px] text-[#9d9d9d]">
                  {exp.period}
                </span>
                <p className="mt-2 text-[15px] leading-[1.7] text-[#aaa9a4]">
                  <strong className="font-medium text-[#f1eee8]">
                    {exp.company} — {exp.role}.
                  </strong>{" "}
                  {exp.description}
                </p>
                {exp.highlights && exp.highlights.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-3 font-mono-label text-[8.5px] text-[#ff8c59]">
                    {exp.highlights.map((h) => (
                      <span key={h.label}>
                        {h.label}: {h.value}
                      </span>
                    ))}
                  </div>
                )}
              </RevealBlock>
            ))}

            <RevealBlock delay={0.08} className="relative">
              <span
                aria-hidden="true"
                className="absolute top-1.5 -left-8 h-2.5 w-2.5 border border-[#ff8c59] bg-[#030303]"
              />
              <span className="font-mono-label text-[9px] text-[#9d9d9d]">
                2023 – {profileData.education.expectedGraduation}
              </span>
              <p className="mt-2 text-[15px] leading-[1.7] text-[#aaa9a4]">
                <strong className="font-medium text-[#f1eee8]">
                  {profileData.education.degree}.
                </strong>{" "}
                {profileData.education.university} · CGPA{" "}
                <span className="text-[#f1eee8]">
                  {profileData.education.cgpa}
                </span>
                . Coursework: {profileData.education.coursework.join(", ")}.
              </p>
              <p className="mt-1.5 text-[13px] text-[#9d9d9d]">
                {profileData.education.schooling.join(" · ")}
              </p>
            </RevealBlock>

            <RevealBlock delay={0.14} className="relative">
              <span
                aria-hidden="true"
                className="absolute top-1.5 -left-8 h-2.5 w-2.5 border border-[#ff8c59] bg-[#030303]"
              />
              <span className="font-mono-label text-[9px] text-[#9d9d9d]">
                OPEN-SOURCE AI SYSTEMS
              </span>
              <p className="mt-2 text-[15px] leading-[1.7] text-[#aaa9a4]">
                <strong className="font-medium text-[#f1eee8]">
                  4 End-to-End Repositories.
                </strong>{" "}
                CRAG Document Q&amp;A, Contract Intelligence NLP (41 CUAD
                categories), Real-Time Industrial Defect Detection, and
                Financial Fraud Detection.
              </p>
            </RevealBlock>
          </div>
        </div>
      </div>

      {/* Full-Width Bordered Reversed 3-Perspective Card */}
      <RevealBlock className="mt-14 border border-[var(--line)] bg-[#060606] p-6 sm:p-10">
        <DisciplineWidget
          initialMode="teach"
          reversed
          headerLeft="HOW INTELLIGENCE TRAVELS"
        />
      </RevealBlock>
    </section>
  );
}
