"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Award, Cpu, Trophy } from "lucide-react";
import { achievementsData } from "@/data/achievements";
import { useMotionPreference } from "@/components/MotionContext";
import {
  RevealBlock,
  RevealLine,
  SectionLabel,
} from "@/components/MotionPrimitives";

type FilterKind = "all" | "learning" | "hackathon";

export function Achievements() {
  const [filter, setFilter] = useState<FilterKind>("all");
  const { motionEnabled } = useMotionPreference();

  const filtered = achievementsData.filter((item) => {
    if (filter === "all") return true;
    if (filter === "hackathon") return item.kind === "Hackathon";
    return item.kind === "Certification" || item.kind === "Workshop";
  });

  return (
    <section
      id="credentials"
      className="chapter border-t border-[var(--line)]"
    >
      <SectionLabel
        left="05 / CREDENTIALS & HACKATHONS"
        right="CERTIFIED. TESTED. HANDS-ON."
      />

      <div className="mt-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <h2 className="font-display text-[clamp(46px,5.5vw,88px)] leading-[1.03] tracking-[-0.035em] text-[#f1eee8]">
          <RevealLine>Proof of craft.</RevealLine>
          <RevealLine delay={0.1}>
            <em className="serif-em">Outside the classroom.</em>
          </RevealLine>
        </h2>

        <RevealBlock delay={0.12}>
          <p className="max-w-[330px] text-[14px] leading-[1.7] text-[#aaa9a4] lg:text-right">
            Industry-backed certifications, generative AI workshops,
            <br />
            and competitive hackathon builds.
          </p>
        </RevealBlock>
      </div>

      {/* Filter Pills + Dynamic Counter */}
      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-y border-[var(--line)] py-4">
        <div className="flex flex-wrap gap-2.5">
          {[
            { id: "all" as const, label: "All milestones" },
            { id: "learning" as const, label: "Certifications & workshops" },
            { id: "hackathon" as const, label: "Hackathons" },
          ].map((btn) => {
            const active = filter === btn.id;
            return (
              <button
                key={btn.id}
                type="button"
                onClick={() => setFilter(btn.id)}
                className={`rounded-full border px-4 py-1.5 text-[12px] transition-colors ${
                  active
                    ? "border-[#f1eee8] bg-[#f1eee8] font-medium text-[#030303]"
                    : "border-[#4a443b] text-[#bdb5ab] hover:border-[#ff8c59] hover:text-[#f1eee8]"
                }`}
              >
                {btn.label}
              </button>
            );
          })}
        </div>

        <span className="font-mono-label text-[9px] text-[#9d9d9d]">
          0{filtered.length} SELECTED MILESTONES
        </span>
      </div>

      {/* Editorial Grid */}
      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item, idx) => {
          const Icon =
            item.kind === "Hackathon"
              ? Trophy
              : item.kind === "Workshop"
              ? Cpu
              : Award;

          return (
            <motion.article
              key={item.id}
              layout={motionEnabled}
              initial={motionEnabled ? { opacity: 0, y: 16 } : false}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              className="flex flex-col justify-between border border-[var(--line)] bg-[#080808] p-6 transition-colors hover:border-[#ff8c59]/60"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[var(--line)] pb-4">
                  <span className="inline-flex items-center gap-2 font-mono-label text-[9px] text-[#ff8c59]">
                    <Icon className="h-3.5 w-3.5" />
                    <span>{item.kind}</span>
                  </span>
                  <span className="font-mono-label text-[9px] text-[#9d9d9d]">
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="font-display mt-5 text-[26px] leading-[1.12] text-[#f1eee8]">
                  {item.title}
                </h3>

                <p className="mt-2 font-mono-label text-[9px] text-[#e5cbb0]">
                  {item.issuerOrContext}
                </p>

                <p className="mt-4 text-[14px] leading-[1.7] text-[#aaa9a4]">
                  {item.detail}
                </p>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
