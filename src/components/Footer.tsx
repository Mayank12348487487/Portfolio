"use client";

import { ArrowUp, ArrowUpRight } from "lucide-react";
import { profileData } from "@/data/profile";
import { SignalText } from "@/components/MotionPrimitives";

export function Footer() {
  const { contact, footer } = profileData;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative z-[2] bg-[#030303] px-[var(--gutter)] pb-12">
      <div className="flex flex-wrap items-center justify-between gap-6 border-t border-[var(--line)] py-8">
        <span className="font-display text-[22px] tracking-[-0.5px] text-[#f1eee8]">
          {profileData.fullName}.
        </span>

        <div className="order-3 flex w-full flex-wrap items-center gap-6 text-[12px] text-[#aaa9a4] sm:order-2 sm:w-auto sm:gap-8">
          <a
            href={contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-[#ff8c59]"
          >
            <SignalText text="LinkedIn" />
            <ArrowUpRight className="h-3 w-3" />
          </a>
          <a
            href={contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-[#ff8c59]"
          >
            <SignalText text="GitHub" />
            <ArrowUpRight className="h-3 w-3" />
          </a>
          <a
            href={contact.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-[#ff8c59]"
          >
            <SignalText text="Instagram" />
            <ArrowUpRight className="h-3 w-3" />
          </a>
          <a
            href={`mailto:${contact.email}`}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-[#ff8c59]"
          >
            <SignalText text="Email" />
            <ArrowUpRight className="h-3 w-3" />
          </a>
          <a
            href={profileData.resumePath}
            download={profileData.resumeFileName}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-[#ff8c59]"
          >
            <SignalText text="Resume" />
            <ArrowUpRight className="h-3 w-3" />
          </a>
        </div>

        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          className="order-2 flex h-10 w-10 items-center justify-center rounded-full border border-[var(--line)] text-[#f1eee8] transition-colors hover:border-[#ff8c59] hover:text-[#ff8c59] sm:order-3"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--line)] pt-5 font-mono-label text-[8px] text-[#8b857e]">
        <span>{footer.copyright}</span>
        <span className="hidden md:inline-block">{footer.middleNote}</span>
        <span>{footer.locationNote}</span>
      </div>
    </footer>
  );
}
