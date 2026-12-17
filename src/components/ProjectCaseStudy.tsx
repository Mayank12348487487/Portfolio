"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, X } from "lucide-react";
import { ProjectItem } from "@/data/projects";
import { ProjectVisual } from "@/components/ProjectVisuals";

interface ProjectCaseStudyProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectCaseStudy({ project, onClose }: ProjectCaseStudyProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#030303]/88 p-3 backdrop-blur-md sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto border border-[var(--line)] bg-[#0b0b0b] p-6 sm:p-9"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[var(--line)] pb-5">
              <div>
                <div className="flex flex-wrap items-center gap-3 font-mono-label text-[9px] text-[#ff8c59]">
                  <span>PROJECT {project.number}</span>
                  <span className="text-[#aaa9a4]">/</span>
                  <span className="text-[#aaa9a4]">{project.category}</span>
                </div>
                <h3
                  id="case-study-title"
                  className="font-display mt-2 text-3xl text-[#f1eee8] sm:text-4xl"
                >
                  {project.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="flex h-10 w-10 shrink-0 items-center justify-center border border-[var(--line)] bg-[#030303] text-[#aaa9a4] transition-colors hover:border-[#ff8c59] hover:text-[#f1eee8]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Visual + Outcome Grid */}
            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <ProjectVisual
                  type={project.visualType}
                  domainLabel={project.liveSlug ?? project.repoSlug}
                  footerLabel={project.category}
                />
              </div>

              <div className="grid grid-cols-2 gap-3 lg:col-span-5">
                {project.outcomes.map((outcome) => (
                  <div
                    key={outcome.label}
                    className="flex flex-col justify-between border border-[var(--line)] bg-[#030303] p-4"
                  >
                    <span className="font-mono-label text-[8px] text-[#9d9d9d]">
                      {outcome.label}
                    </span>
                    <span className="font-display mt-2 text-xl text-[#f1eee8]">
                      {outcome.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Problem & Approach */}
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="border border-[var(--line)] bg-[#030303] p-5">
                <h4 className="font-mono-label text-[9px] text-[#ff8c59]">
                  Problem Statement
                </h4>
                <p className="mt-3 text-sm leading-[1.75] text-[#aaa9a4]">
                  {project.problemStatement}
                </p>
              </div>
              <div className="border border-[var(--line)] bg-[#030303] p-5">
                <h4 className="font-mono-label text-[9px] text-[#e5cbb0]">
                  Engineering Approach
                </h4>
                <p className="mt-3 text-sm leading-[1.75] text-[#aaa9a4]">
                  {project.approach}
                </p>
              </div>
            </div>

            {/* Architecture Stages */}
            <div className="mt-8">
              <h4 className="font-mono-label text-[9px] text-[#e5cbb0]">
                Technical Architecture Pipeline
              </h4>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
                {project.architecture.map((stage) => (
                  <div
                    key={stage.step}
                    className="border border-[var(--line)] bg-[#030303] p-4"
                  >
                    <span className="font-mono-label text-[8px] text-[#ff8c59]">
                      STAGE {stage.step}
                    </span>
                    <h5 className="font-display mt-1.5 text-lg text-[#f1eee8]">
                      {stage.title}
                    </h5>
                    <p className="mt-2 text-xs leading-relaxed text-[#aaa9a4]">
                      {stage.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Verified Implementation & Stack */}
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-12">
              <div className="md:col-span-7">
                <h4 className="font-mono-label text-[9px] text-[#e5cbb0]">
                  Key Implementation
                </h4>
                <ul className="mt-3 space-y-2">
                  {project.keyImplementation.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#aaa9a4]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#ff8c59]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="md:col-span-5">
                <h4 className="font-mono-label text-[9px] text-[#e5cbb0]">
                  Technologies Used
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="border border-[var(--line)] bg-[#030303] px-2.5 py-1 font-mono-label text-[9px] text-[#f1eee8]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Links */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--line)] pt-6">
              <div className="flex flex-wrap items-center gap-4">
                {project.liveDemoUrl && (
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pill-link"
                  >
                    <span>Open live application</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={project.liveDemoUrl ? "text-link" : "pill-link"}
                >
                  <span>View GitHub repository</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="font-mono-label text-[10px] text-[#aaa9a4] hover:text-[#ff8c59]"
              >
                CLOSE ESC
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
