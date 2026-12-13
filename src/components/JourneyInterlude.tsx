"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { profileData } from "@/data/profile";
import { useMotionPreference } from "@/components/MotionContext";
import {
  RevealBlock,
  RevealLine,
  SectionLabel,
} from "@/components/MotionPrimitives";

export function JourneyInterlude() {
  const { motionEnabled } = useMotionPreference();
  const wrapRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!motionEnabled || !wrapRef.current || !lineRef.current) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: wrapRef.current,
            start: "top 75%",
            end: "bottom 75%",
            scrub: 0.6,
          },
        }
      );
    }, wrapRef);

    return () => ctx.revert();
  }, [motionEnabled]);

  return (
    <section className="chapter border-t border-[var(--line)]">
      <SectionLabel
        left="INTERLUDE / STILL BECOMING"
        right="A JOURNEY IN MOTION"
      />

      <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="font-display text-[clamp(44px,5vw,78px)] leading-[1.02] tracking-[-0.035em] text-[#f1eee8]">
            <RevealLine>Started with code.</RevealLine>
            <RevealLine delay={0.1}>
              <em className="serif-em">Kept asking why.</em>
            </RevealLine>
          </h2>
        </div>

        {/* Vertical Solid-Dot Timeline */}
        <div ref={wrapRef} className="lg:col-span-7">
          <div className="relative space-y-10 pl-8">
            <div
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-[4px] w-px bg-[var(--line)]"
            />
            <div
              ref={lineRef}
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-[4px] w-px origin-top bg-[#f1eee8]/65"
            />
            {profileData.journeyMilestones.map((item, idx) => (
              <RevealBlock
                key={item.year}
                delay={idx * 0.06}
                className="relative"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-1.5 -left-8 h-2.5 w-2.5 rounded-full bg-[#f1eee8]"
                />
                <span className="font-mono-label text-[9px] text-[#9d9d9d]">
                  {item.year}
                </span>
                <h3 className="mt-2 text-[17px] font-medium text-[#f1eee8]">
                  {item.title}
                </h3>
                <p className="mt-2 max-w-[540px] text-[14px] leading-[1.7] text-[#aaa9a4]">
                  {item.detail}
                </p>
              </RevealBlock>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
