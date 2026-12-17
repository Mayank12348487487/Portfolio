"use client";

import { useState } from "react";
import { ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import { ProjectItem, projectsData } from "@/data/projects";
import { ProjectVisual } from "@/components/ProjectVisuals";
import { ProjectCaseStudy } from "@/components/ProjectCaseStudy";
import {
  ArtworkReveal,
  RevealBlock,
  RevealLine,
  SectionLabel,
  SignalText,
} from "@/components/MotionPrimitives";

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const project1 = projectsData[0]; // CRAG
  const middlePair = projectsData.slice(1, 3); // Contract Intelligence & Defect Detection
  const project4 = projectsData[3]; // Fraud Detection

  return (
    <section id="work" className="chapter border-t border-[var(--line)]">
      <SectionLabel
        left="02 / SELECTED WORK"
        right="BUILT. BENCHMARKED. OPEN-SOURCE."
      />

      {/* Split Editorial Header */}
      <div className="mt-14 flex flex-col justify-between gap-6 border-b border-[var(--line)] pb-14 lg:flex-row lg:items-end">
        <h2 className="font-display text-[clamp(46px,5.5vw,88px)] leading-[1.03] tracking-[-0.035em] text-[#f1eee8]">
          <RevealLine>Ideas are a start.</RevealLine>
          <RevealLine delay={0.1}>
            <em className="serif-em">This is the work.</em>
          </RevealLine>
        </h2>

        <RevealBlock delay={0.14}>
          <p className="max-w-[350px] text-[14px] leading-[1.7] text-[#aaa9a4] lg:text-right">
            From corrective RAG and 41-category Legal NLP
            <br />
            to edge computer vision and fraud detection.
            <br />
            Four production-grade systems built end-to-end.
          </p>
        </RevealBlock>
      </div>

      {/* Project 01 — Featured 2-Col Split */}
      <div className="mt-14 grid grid-cols-1 items-center gap-10 border-b border-[var(--line)] pb-16 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
        <div className="relative">
          <a
            href={project1.liveDemoUrl ?? project1.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${project1.title} live application`}
            className="block"
          >
            <ArtworkReveal>
              <ProjectVisual
                type={project1.visualType}
                domainLabel={project1.liveSlug ?? project1.repoSlug}
                footerLabel="AGENTIC AI · CORRECTIVE RAG + MONGODB"
                badgeText="LIVE DEMO"
                featured
              />
            </ArtworkReveal>
          </a>
          <a
            href={project1.liveDemoUrl ?? project1.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${project1.title} live application`}
            className="absolute right-5 bottom-12 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-[#f1eee8] text-[#030303] shadow-lg transition-transform duration-200 hover:scale-105 hover:bg-[#ff8c59]"
          >
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <RevealBlock delay={0.1}>
          <div className="flex items-center gap-5 font-mono-label text-[10px] text-[#9d9d9d]">
            <span className="text-[#ff8c59]">{project1.number}</span>
            <span>{project1.category}</span>
          </div>

          <h3 className="font-display mt-4 text-[clamp(32px,3.2vw,48px)] leading-[1.06] tracking-[-0.025em] text-[#f1eee8]">
            <RevealLine delay={0.05}>{project1.title}</RevealLine>
          </h3>

          <p className="mt-4 max-w-[480px] text-[15px] leading-[1.75] text-[#aaa9a4]">
            {project1.summary}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-7">
            <a
              href={project1.liveDemoUrl ?? project1.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link group"
            >
              <SignalText text="Live demo" />
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href={project1.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link group"
            >
              <SignalText text="GitHub repository" />
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <button
              type="button"
              onClick={() => setSelectedProject(project1)}
              className="text-link group"
            >
              <SignalText text="Explore case study" />
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </RevealBlock>
      </div>

      {/* Projects 02 & 03 Side-by-Side Cards */}
      <div className="mt-14 grid grid-cols-1 gap-10 border-b border-[var(--line)] pb-16 lg:grid-cols-2 lg:gap-12">
        {middlePair.map((project, idx) => (
          <RevealBlock key={project.id} delay={idx * 0.12}>
            <article className="flex flex-col">
              <div className="relative">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${project.title} GitHub repository`}
                  className="block"
                >
                  <ArtworkReveal delay={idx * 0.08}>
                    <ProjectVisual
                      type={project.visualType}
                      domainLabel={project.repoSlug}
                      footerLabel={
                        idx === 0
                          ? "LEGAL NLP · 41 CUAD CATEGORIES · 40/40 TESTS"
                          : "EDGE VISION · YOLOv8 + ONNX · ~8.1ms GPU"
                      }
                      badgeText="DOCKERIZED"
                    />
                  </ArtworkReveal>
                </a>

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${project.title} on GitHub`}
                  className={`absolute right-5 bottom-12 z-20 flex h-12 w-12 items-center justify-center rounded-full shadow-lg transition-transform duration-200 hover:scale-105 ${
                    idx === 0
                      ? "bg-[#f1eee8] text-[#030303] hover:bg-[#ff8c59]"
                      : "border border-[var(--line)] bg-[#0b0b0b] text-[#f1eee8] hover:border-[#ff8c59] hover:bg-[#ff8c59] hover:text-[#030303]"
                  }`}
                >
                  {idx === 0 ? (
                    <ArrowRight className="h-4 w-4" />
                  ) : (
                    <ArrowUpRight className="h-4 w-4" />
                  )}
                </a>
              </div>

              <div className="mt-6 flex items-center gap-5 font-mono-label text-[10px] text-[#9d9d9d]">
                <span className="text-[#ff8c59]">{project.number}</span>
                <span>{project.category}</span>
              </div>

              <h3 className="font-display mt-3 text-[clamp(28px,2.5vw,38px)] leading-[1.1] tracking-[-0.02em] text-[#f1eee8]">
                <RevealLine>{project.title}</RevealLine>
              </h3>

              <p className="mt-3 text-[14px] leading-[1.7] text-[#aaa9a4]">
                {project.summary}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-6">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link group"
                >
                  <SignalText text="GitHub repository" />
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="text-link group"
                >
                  <SignalText text="Explore case study" />
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>
            </article>
          </RevealBlock>
        ))}
      </div>

      {/* Project 04 — Featured Reversed Split (Financial Fraud Detection) */}
      <div className="mt-14 grid grid-cols-1 items-center gap-10 border-b border-[var(--line)] pb-16 lg:grid-cols-[0.92fr_1.08fr] lg:gap-14">
        <RevealBlock delay={0.1} className="order-2 lg:order-1">
          <div className="flex items-center gap-5 font-mono-label text-[10px] text-[#9d9d9d]">
            <span className="text-[#ff8c59]">{project4.number}</span>
            <span>{project4.category}</span>
          </div>

          <h3 className="font-display mt-4 text-[clamp(32px,3.2vw,48px)] leading-[1.06] tracking-[-0.025em] text-[#f1eee8]">
            <RevealLine delay={0.05}>{project4.title}</RevealLine>
          </h3>

          <p className="mt-4 max-w-[480px] text-[15px] leading-[1.75] text-[#aaa9a4]">
            {project4.summary}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-7">
            <a
              href={project4.liveDemoUrl ?? project4.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link group"
            >
              <SignalText text="Live demo" />
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href={project4.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link group"
            >
              <SignalText text="GitHub repository" />
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <button
              type="button"
              onClick={() => setSelectedProject(project4)}
              className="text-link group"
            >
              <SignalText text="Explore case study" />
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </RevealBlock>

        <div className="relative order-1 lg:order-2">
          <a
            href={project4.liveDemoUrl ?? project4.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${project4.title} live application`}
            className="block"
          >
            <ArtworkReveal>
              <ProjectVisual
                type={project4.visualType}
                domainLabel={project4.liveSlug ?? project4.repoSlug}
                footerLabel="SUPERVISED ML · 12 FEATURES · 10% THRESHOLD"
                badgeText="LIVE DEMO"
                featured
              />
            </ArtworkReveal>
          </a>
          <a
            href={project4.liveDemoUrl ?? project4.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${project4.title} live application`}
            className="absolute right-5 bottom-12 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-[#f1eee8] text-[#030303] shadow-lg transition-transform duration-200 hover:scale-105 hover:bg-[#ff8c59]"
          >
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>

      {/* Secondary Work Rows ("MORE WAYS I BUILD") */}
      <RevealBlock className="mt-14">
        <p className="font-mono-label text-[9px] text-[#9d9d9d]">
          MORE WAYS I BUILD
        </p>

        <div className="mt-5 divide-y divide-[var(--line)] border-y border-[var(--line)]">
          <a
            href="#experience"
            onClick={(e) => {
              e.preventDefault();
              document
                .getElementById("experience")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="group flex items-center justify-between gap-4 py-6 transition-colors"
          >
            <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-8">
              <span className="font-mono-label text-[9px] text-[#9d9d9d]">
                05 / SEARCH RANKING PIPELINE
              </span>
              <span className="font-display text-[26px] text-[#f1eee8] transition-all duration-200 group-hover:translate-x-1.5 group-hover:text-[#ff8c59] sm:text-[32px]">
                FlyRankAI Search Ranking Engine
              </span>
              <span className="inline-block w-fit border border-[var(--line)] px-2 py-0.5 font-mono-label text-[8px] text-[#aaa9a4]">
                INTERNSHIP
              </span>
            </div>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-[#aaa9a4] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#ff8c59]" />
          </a>

          <a
            href="#credentials"
            onClick={(e) => {
              e.preventDefault();
              document
                .getElementById("credentials")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="group flex items-center justify-between gap-4 py-6 transition-colors"
          >
            <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-8">
              <span className="font-mono-label text-[9px] text-[#9d9d9d]">
                06 / SMART INDIA HACKATHON 2024
              </span>
              <span className="font-display text-[26px] text-[#f1eee8] transition-all duration-200 group-hover:translate-x-1.5 group-hover:text-[#ff8c59] sm:text-[32px]">
                AgriVision Crop Disease &amp; Yield Platform
              </span>
            </div>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-[#aaa9a4] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#ff8c59]" />
          </a>

          <a
            href="#credentials"
            onClick={(e) => {
              e.preventDefault();
              document
                .getElementById("credentials")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="group flex items-center justify-between gap-4 py-6 transition-colors"
          >
            <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-8">
              <span className="font-mono-label text-[9px] text-[#9d9d9d]">
                07 / COLLEGE HACKATHON 2024
              </span>
              <span className="font-display text-[26px] text-[#f1eee8] transition-all duration-200 group-hover:translate-x-1.5 group-hover:text-[#ff8c59] sm:text-[32px]">
                AI Chatbot with Session &amp; Memory Management
              </span>
            </div>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-[#aaa9a4] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#ff8c59]" />
          </a>
        </div>

        {/* Expandable <details> Disclosure */}
        <details className="group border-b border-[var(--line)] py-5">
          <summary className="flex cursor-pointer list-none items-center justify-between text-[14px] text-[#aaa9a4] transition-colors hover:text-[#f1eee8]">
            <span>Inside the production stacks</span>
            <Plus className="h-4 w-4 transition-transform duration-200 group-open:rotate-45" />
          </summary>
          <div className="mt-4 max-w-3xl text-[14px] leading-[1.75] text-[#aaa9a4]">
            <p>
              Core architecture stack across repositories:{" "}
              <span className="text-[#f1eee8]">
                LangGraph, LangChain, MetaLLAMA, FAISS, ChromaDB, MongoDB,
                FastTFIDFVectorizer (41 CUAD Categories), Legal NER, YOLOv8,
                ONNX Runtime, OpenCV, Scikit-learn, XGBoost, SMOTE, FastAPI,
                React (Vite), Docker Compose, Prometheus, and pytest (40/40)
              </span>
              .
            </p>
          </div>
        </details>

        {/* Bottom 4 Direct GitHub Repository Links */}
        <div className="mt-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <span className="font-mono-label text-[9px] text-[#9d9d9d]">
            PROJECT REPOSITORIES →
          </span>
          <div className="flex flex-wrap gap-6 sm:gap-8">
            <a
              href={project1.liveDemoUrl ?? project1.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              <SignalText text="CRAG System" />
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={middlePair[0].githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              <SignalText text="Contract NLP" />
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={middlePair[1].githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              <SignalText text="Defect Vision" />
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={project4.liveDemoUrl ?? project4.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              <SignalText text="Fraud Detection" />
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </RevealBlock>

      <ProjectCaseStudy
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
