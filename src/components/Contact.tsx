"use client";

import { ArrowUpRight } from "lucide-react";
import { profileData } from "@/data/profile";
import { useMotionPreference } from "@/components/MotionContext";
import {
  RevealBlock,
  RevealLine,
  SectionLabel,
  SignalText,
} from "@/components/MotionPrimitives";

export function Contact() {
  const { contact } = profileData;
  const hasInstagram = Boolean(contact.instagram.url);
  const { motionEnabled } = useMotionPreference();

  return (
    <section
      id="contact"
      className="chapter border-t border-[var(--line)] pb-16"
    >
      <SectionLabel left="06 / THE NEXT CHAPTER" right="LET'S MAKE IT MATTER" />

      <div className="mt-14">
        <p className="inline-flex items-center gap-2.5 font-mono-label text-[9px] text-[#aaa9a4]">
          <span
            className={`inline-block h-[5px] w-[5px] rounded-full bg-[#ff8c59] ${
              motionEnabled ? "animate-pulse" : ""
            }`}
            style={{ boxShadow: "0 0 10px rgba(255, 140, 89, 0.7)" }}
          />
          <span>{profileData.availability}</span>
        </p>

        <h2 className="font-display mt-7 text-[clamp(54px,8.3vw,138px)] leading-[0.98] tracking-[-0.04em] text-[#f1eee8]">
          <RevealLine>Something great</RevealLine>
          <RevealLine delay={0.1}>
            starts with <em className="serif-em">a hello.</em>
          </RevealLine>
        </h2>

        <RevealBlock delay={0.15}>
          <div className="mt-10 flex flex-wrap items-center gap-8">
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-5 border-b border-[#f1eee8]/40 pb-2 text-[20px] text-[#f1eee8] transition-colors hover:border-[#ff8c59] hover:text-[#ff8c59] sm:text-[24px]"
            >
              <SignalText text="Let's connect" />
              <ArrowUpRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href={`mailto:${contact.email}`}
              className="text-link group"
            >
              <SignalText text="Email" />
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href={profileData.resumePath}
              download={profileData.resumeFileName}
              className="text-link group"
            >
              <SignalText text="Download Resume" />
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href={contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link group"
            >
              <SignalText text="GitHub" />
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            {hasInstagram && (
              <a
                href={contact.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link group"
              >
                <SignalText text="Instagram" />
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            )}
          </div>

          <div className="mt-7 space-y-1 text-[13px] leading-[1.7] text-[#9d9d9d]">
            <p>
              {contact.email} · {contact.phone}
            </p>
            <p>{contact.noteLine1}</p>
            <p>{contact.noteLine2}</p>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
