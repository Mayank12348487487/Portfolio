"use client";

import { ArrowUpRight } from "lucide-react";
import { profileData } from "@/data/profile";
import {
  CountUpNumber,
  RevealBlock,
  SignalText,
} from "@/components/MotionPrimitives";

export function ProofStrip() {
  return (
    <section
      aria-label="Key Engineering Proof Metrics"
      className="relative z-[2] grid grid-cols-3 gap-4 border-y border-[var(--line)] bg-[#080808] px-[var(--gutter)] py-7 sm:py-9 lg:grid-cols-[1.2fr_1.5fr_1fr_1fr] lg:gap-9"
    >
      <RevealBlock delay={0} className="border-r border-[var(--line)] pr-4">
        <strong className="font-display block text-[30px] leading-none font-normal tracking-[-1.6px] text-[#f1eee8] sm:text-[42px] lg:text-[46px]">
          0.24<span className="text-[#ff8c59]">→</span>
          <CountUpNumber target={0.74} decimals={2} />
        </strong>
        <p className="mt-2 font-mono-label text-[9px] leading-[1.6] text-[#9d9d9d]">
          {profileData.proofStrip[0].label}
        </p>
      </RevealBlock>

      <RevealBlock delay={0.08} className="border-r border-[var(--line)] pr-4">
        <strong className="font-display block text-[30px] leading-none font-normal tracking-[-1.6px] text-[#f1eee8] sm:text-[42px] lg:text-[46px]">
          <CountUpNumber target={94} />
          <span className="text-[#ff8c59]">%</span>
        </strong>
        <p className="mt-2 font-mono-label text-[9px] leading-[1.6] text-[#9d9d9d]">
          {profileData.proofStrip[1].label}
        </p>
      </RevealBlock>

      <RevealBlock
        delay={0.16}
        className="pr-4 lg:border-r lg:border-[var(--line)]"
      >
        <strong className="font-display block text-[30px] leading-none font-normal tracking-[-1.6px] text-[#f1eee8] sm:text-[42px] lg:text-[46px]">
          <CountUpNumber target={8.1} decimals={1} prefix="~" />
          <span className="text-[#ff8c59]">ms</span>
        </strong>
        <p className="mt-2 font-mono-label text-[9px] leading-[1.6] text-[#9d9d9d]">
          {profileData.proofStrip[2].label}
        </p>
      </RevealBlock>

      {/* 4th cell link on desktop */}
      <a
        href="#impact"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById("impact")?.scrollIntoView({ behavior: "smooth" });
        }}
        className="group hidden items-center justify-between gap-4 font-mono-label text-[9px] leading-[1.9] text-[#c9c9c9] transition-colors hover:text-[#ff8c59] lg:flex"
      >
        <span>
          <SignalText text="THE WORK." />
          <br />
          <SignalText text="THE REAL-WORLD IMPACT." />
        </span>
        <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </a>
    </section>
  );
}
