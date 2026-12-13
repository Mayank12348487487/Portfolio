"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { profileData } from "@/data/profile";
import { SignalText } from "@/components/MotionPrimitives";

const NAV_LINKS = [
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
];

export function Navbar() {
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (y > 120 && y > lastScrollY.current + 6) {
        setHidden(true);
        setMobileOpen(false);
      } else if (y < lastScrollY.current - 6 || y <= 80) {
        setHidden(false);
      }
      lastScrollY.current = y;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    if (id === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      data-hidden={hidden ? "true" : "false"}
      className={`fixed top-4 right-4 left-4 z-30 mx-auto max-w-[1120px] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] sm:right-8 sm:left-8 ${
        hidden ? "-translate-y-[120px]" : "translate-y-0"
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="glass-navigation flex h-[68px] items-center justify-between rounded-[22px] pr-4 pl-6 sm:pr-[22px] sm:pl-[28px]"
      >
        {/* Left Wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            scrollTo("top");
          }}
          className="font-display text-[19px] tracking-[-0.3px] text-[#f1eee8] transition-colors hover:text-[#ff8c59]"
        >
          {profileData.fullName}
        </a>

        {/* Desktop Links + Glass CTA with SignalText scramble */}
        <div className="hidden items-center md:flex">
          <ul className="flex items-center gap-[38px] text-[12px] text-[#f1eee8]/90">
            {NAV_LINKS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(item.id);
                  }}
                  className="transition-colors duration-200 hover:text-[#ff8c59]"
                >
                  <SignalText text={item.label} />
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("contact");
            }}
            className="nav-contact-btn ml-6 inline-flex h-[42px] items-center gap-3 px-[19px] text-[12px]"
          >
            <SignalText text="Let's talk" />
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-glass-menu"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="inline-flex items-center gap-2 text-[12px] text-[#f1eee8] md:hidden"
        >
          <span>{mobileOpen ? "Close" : "Menu"}</span>
          {mobileOpen ? (
            <X className="h-4 w-4" />
          ) : (
            <Menu className="h-4 w-4" />
          )}
        </button>
      </nav>

      {/* Mobile Floating Glass Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-glass-menu"
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="glass-navigation mt-3 rounded-[22px] p-6 md:hidden"
          >
            <ul className="divide-y divide-[#f1eee8]/15">
              {NAV_LINKS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(item.id);
                    }}
                    className="font-display flex items-center justify-between py-4 text-[26px] text-[#f1eee8] transition-colors hover:text-[#ff8c59]"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-4 w-4 text-[#aaa9a4]" />
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-4 flex flex-col gap-3 border-t border-[#f1eee8]/15 pt-5">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("contact");
                }}
                className="nav-contact-btn flex h-12 w-full items-center justify-center gap-2 text-[13px]"
              >
                <span>Let&apos;s talk</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={profileData.resumePath}
                download={profileData.resumeFileName}
                className="flex h-10 w-full items-center justify-center gap-2 font-mono-label text-[#aaa9a4] hover:text-[#ff8c59]"
              >
                Download Resume ↗
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
