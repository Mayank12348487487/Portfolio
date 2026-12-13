"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { profileData } from "@/data/profile";
import { useMotionPreference } from "@/components/MotionContext";
import { RevealLine, SignalText } from "@/components/MotionPrimitives";

export function Hero() {
  const { motionEnabled } = useMotionPreference();
  const contentRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!motionEnabled || !heroRef.current || !contentRef.current) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.to(contentRef.current, {
        y: -48,
        opacity: 0.12,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.5,
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, [motionEnabled]);

  const scrollToWork = () => {
    document.getElementById("work")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={heroRef}
      id="top"
      className="relative flex min-h-[850px] max-h-[1150px] h-[100svh] flex-col overflow-hidden px-[var(--gutter)] pt-[118px] pb-[30px]"
    >
      {/* 4-column subtle architectural vertical grid */}
      <div aria-hidden="true" className="hero-grid" />

      {/* Top Row: Live dot role + Location */}
      <motion.div
        initial={motionEnabled ? { opacity: 0, y: -8 } : false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.05 }}
        className="relative z-10 flex items-center justify-between font-mono-label text-[9px] text-[#a0a0a0]"
      >
        <span className="inline-flex items-center gap-2.5">
          <span
            className={`inline-block h-[5px] w-[5px] rounded-full bg-[#ff8c59] ${
              motionEnabled ? "animate-pulse" : ""
            }`}
            style={{ boxShadow: "0 0 10px rgba(255, 140, 89, 0.7)" }}
          />
          <span>{profileData.role}</span>
        </span>
        <span className="hidden sm:inline-block">{profileData.locationTag}</span>
      </motion.div>

      {/* Left Side Callout (Desktop) */}
      <motion.div
        aria-hidden="true"
        initial={motionEnabled ? { opacity: 0, x: -12 } : false}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: 0.28 }}
        className="pointer-events-none absolute top-[34%] left-[var(--gutter)] z-10 hidden flex-col gap-3 lg:flex"
      >
        <span className="font-mono-label text-[9px] text-[#ff8c59]">
          01 / PRESENCE
        </span>
        <span className="text-xl leading-none text-[#ff8c59]">+</span>
        <div className="font-mono-label text-[8px] leading-[1.9] text-[#9d9d9d]">
          <div>MACHINE LEARNING</div>
          <div>AGENTIC AI</div>
          <div>COMPUTER VISION</div>
        </div>
      </motion.div>

      {/* Centerpiece Editorial Lockup */}
      <div
        ref={contentRef}
        className="relative z-10 my-auto flex flex-col items-center pt-20 text-center sm:pt-24"
      >
        <motion.p
          initial={
            motionEnabled ? { opacity: 0, letterSpacing: "2.4px" } : false
          }
          animate={{ opacity: 1, letterSpacing: "1.6px" }}
          transition={{ duration: 0.75, delay: 0.1 }}
          className="mb-4 font-mono-label text-[9px] text-[#d6d2c9]"
        >
          {profileData.heroKicker}
        </motion.p>

        <h1 className="font-display max-w-[1080px] text-[clamp(74px,12.2vw,196px)] leading-[0.98] tracking-[-0.05em] text-[#f1eee8] drop-shadow-[0_6px_45px_rgba(0,0,0,0.85)]">
          <RevealLine immediate delay={0.18}>
            {profileData.firstName}{" "}
            <span className="hero-title-em">{profileData.lastName}</span>
          </RevealLine>
        </h1>

        <div className="mt-7 flex flex-col items-center gap-7">
          <p className="max-w-[540px] text-[15px] leading-[1.7] text-[#f1eee8]/95 drop-shadow-[0_2px_18px_rgba(0,0,0,0.9)] sm:text-[16px]">
            <RevealLine immediate delay={0.34}>
              {profileData.heroDescriptionLine1}
            </RevealLine>
            <RevealLine immediate delay={0.44}>
              {profileData.heroDescriptionLine2}
            </RevealLine>
          </p>

          <motion.div
            initial={motionEnabled ? { opacity: 0, y: 14 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.54 }}
            className="flex flex-wrap items-center justify-center gap-6 sm:gap-8"
          >
            <button
              type="button"
              onClick={scrollToWork}
              className="pill-link group"
            >
              <SignalText text="Explore My Work" />
              <ArrowDown className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-y-0.5" />
            </button>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollToContact();
              }}
              className="text-link group"
            >
              <SignalText text="Start a Conversation" />
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href={profileData.resumePath}
              download={profileData.resumeFileName}
              className="text-link group"
            >
              <SignalText text="Resume" />
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </motion.div>
        </div>
      </div>

      {/* Bottom Row */}
      <motion.div
        initial={motionEnabled ? { opacity: 0 } : false}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.65 }}
        className="relative z-10 flex items-center justify-between pt-8 font-mono-label text-[8px] text-[#999]"
      >
        <a
          href="#about"
          onClick={(e) => {
            e.preventDefault();
            document
              .getElementById("about")
              ?.scrollIntoView({ behavior: "smooth" });
          }}
          className="inline-flex items-center gap-3.5 transition-colors hover:text-[#f1eee8]"
        >
          <span
            aria-hidden="true"
            className={`h-8 w-px bg-gradient-to-b from-transparent to-[#ff8c59] ${
              motionEnabled ? "animate-pulse" : ""
            }`}
          />
          <SignalText text="SCROLL TO DISCOVER" />
          <ArrowDown
            className={`h-3 w-3 ${motionEnabled ? "animate-bounce" : ""}`}
          />
        </a>

        <span className="hidden sm:inline-block">
          ENGINEERING &amp; RESEARCH · B.TECH 2027
        </span>

        <a
          href="#work"
          onClick={(e) => {
            e.preventDefault();
            scrollToWork();
          }}
          className="hidden items-center gap-2 transition-colors hover:text-[#ff8c59] md:inline-flex"
        >
          <SignalText text="NEURAL MIRROR" />
          <ArrowUpRight className="h-3 w-3" />
        </a>
      </motion.div>
    </section>
  );
}
