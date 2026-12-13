"use client";

import { ArrowUpRight } from "lucide-react";
import { profileData } from "@/data/profile";
import { DisciplineWidget } from "@/components/DisciplineWidget";
import {
  RevealBlock,
  RevealLine,
  SectionLabel,
  SignalText,
} from "@/components/MotionPrimitives";

export function About() {
  return (
    <section id="about" className="chapter">
      <SectionLabel
        left={profileData.about.eyebrowLeft}
        right={profileData.about.eyebrowRight}
      />

      <div className="mt-16 grid grid-cols-1 items-center gap-14 lg:mt-20 lg:grid-cols-[0.9fr_1.1fr] lg:gap-[8%]">
        {/* Interactive 3-Discipline Canvas Widget */}
        <RevealBlock delay={0.1} className="order-2 lg:order-1">
          <DisciplineWidget initialMode="build" />
        </RevealBlock>

        {/* Editorial Narrative */}
        <div className="order-1 lg:order-2">
          <h2 className="font-display text-[clamp(42px,3.8vw,64px)] leading-[1.03] tracking-[-0.035em] text-[#f1eee8]">
            <RevealLine>{profileData.about.headingLine1}</RevealLine>
            <RevealLine delay={0.1}>
              <em className="serif-em">{profileData.about.headingLine2}</em>
            </RevealLine>
          </h2>

          <RevealBlock delay={0.15}>
            <p className="mt-7 text-[17px] leading-[1.65] text-[#f1eee8]">
              {profileData.about.lead}
            </p>

            <p className="mt-5 max-w-[560px] text-[15px] leading-[1.8] text-[#aaa9a4]">
              I&apos;m Mayank Joshi, a final-year B.Tech Data Science (AI/ML)
              student at Maharishi University of Information Technology, Noida
              (CGPA 8.7 / 10) with ML and Data Science internships at FlyRankAI
              and Zalima. I enjoy designing{" "}
              <span className="border-b border-[#f1eee8]/40 text-[#f1eee8]">
                end-to-end machine learning pipelines, multi-agent LLM workflows,
                and deployed real-world systems
              </span>{" "}
              that are useful, measurable, and reliable.
            </p>

            <div className="mt-7">
              <a
                href={profileData.resumePath}
                download={profileData.resumeFileName}
                className="text-link group"
              >
                <SignalText text="Download resume" />
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>

            <p className="mt-10 font-mono-label text-[9px] tracking-[1.5px] text-[#8b857e]">
              {profileData.about.trio}
            </p>
          </RevealBlock>
        </div>
      </div>
    </section>
  );
}
