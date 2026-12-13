"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import { useMotionPreference } from "@/components/MotionContext";

const SCRAMBLE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/+-·";

/**
 * Recreates the target portfolio's `.signal-text` scramble-on-hover effect
 * while keeping an accessible sr-only label and fixed width layout.
 */
export function SignalText({ text }: { text: string }) {
  const { motionEnabled } = useMotionPreference();
  const [scrambledText, setScrambledText] = useState<string | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const triggerScramble = () => {
    if (!motionEnabled) return;
    if (rafRef.current) window.cancelAnimationFrame(rafRef.current);

    const start = performance.now();
    const duration = 340;

    const frame = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const revealedCount = Math.floor(progress * text.length);

      let next = "";
      for (let i = 0; i < text.length; i++) {
        const ch = text[i];
        if (ch === " ") {
          next += " ";
        } else if (i < revealedCount) {
          next += ch;
        } else {
          next +=
            SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
        }
      }

      if (progress < 1) {
        setScrambledText(next);
        rafRef.current = window.requestAnimationFrame(frame);
      } else {
        setScrambledText(null);
      }
    };

    rafRef.current = window.requestAnimationFrame(frame);
  };

  return (
    <span
      onMouseEnter={triggerScramble}
      className="relative inline-grid align-middle"
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="invisible col-start-1 row-start-1">
        {text}
      </span>
      <span aria-hidden="true" className="col-start-1 row-start-1">
        {motionEnabled && scrambledText !== null ? scrambledText : text}
      </span>
    </span>
  );
}

/**
 * Masked upward line reveal (`.line-mask > .reveal-line`) triggered on scroll or mount.
 */
export function RevealLine({
  children,
  delay = 0,
  immediate = false,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  immediate?: boolean;
  className?: string;
}) {
  const { motionEnabled } = useMotionPreference();

  if (!motionEnabled) {
    return <span className={`block ${className}`}>{children}</span>;
  }

  return (
    <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
      {immediate ? (
        <motion.span
          initial={{ y: "105%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          transition={{
            duration: 0.78,
            delay,
            ease: [0.22, 1, 0.36, 1],
          }}
          className={`block ${className}`}
        >
          {children}
        </motion.span>
      ) : (
        <motion.span
          initial={{ y: "105%", opacity: 0 }}
          whileInView={{ y: "0%", opacity: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{
            duration: 0.75,
            delay,
            ease: [0.22, 1, 0.36, 1],
          }}
          className={`block ${className}`}
        >
          {children}
        </motion.span>
      )}
    </span>
  );
}

/**
 * Fade + upward drift block for paragraphs, cards, and action rows.
 */
export function RevealBlock({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const { motionEnabled } = useMotionPreference();

  if (!motionEnabled) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{
        duration: 0.68,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Animated section label bar whose top hairline draws left-to-right on scroll.
 */
export function SectionLabel({
  left,
  right,
}: {
  left: string;
  right: string;
}) {
  const { motionEnabled } = useMotionPreference();

  return (
    <div className="relative pt-5">
      <motion.div
        aria-hidden="true"
        initial={motionEnabled ? { scaleX: 0 } : false}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="absolute top-0 right-0 left-0 h-px origin-left bg-[var(--line)]"
      />
      <motion.div
        initial={motionEnabled ? { opacity: 0, y: 8 } : false}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="flex items-center justify-between gap-4 font-mono-label text-[9px] tracking-[1.4px] text-[#9d9d9d]"
      >
        <span className="inline-flex items-center gap-2.5 text-[#e5cbb0]">
          <span className="inline-block h-1.5 w-1.5 bg-[#ff8c59]" />
          <span>{left}</span>
        </span>
        <span className="hidden sm:inline-block">{right}</span>
      </motion.div>
    </div>
  );
}

/**
 * Smooth clip-path curtain reveal for Selected Work browser frames.
 */
export function ArtworkReveal({
  children,
  delay = 0,
}: {
  children: ReactNode;
  delay?: number;
}) {
  const { motionEnabled } = useMotionPreference();

  if (!motionEnabled) {
    return <div>{children}</div>;
  }

  return (
    <motion.div
      initial={{ clipPath: "inset(10% 0% 10% 0%)", opacity: 0.4, scale: 1.03 }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Kinetic count-up number animation triggered on scroll.
 */
export function CountUpNumber({
  target,
  decimals = 0,
  prefix = "",
  suffix = "",
}: {
  target: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
}) {
  const { motionEnabled } = useMotionPreference();
  const ref = useRef<HTMLSpanElement>(null);
  const [val, setVal] = useState(target);
  const started = useRef(false);

  useEffect(() => {
    if (!motionEnabled) {
      return;
    }

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting || started.current) return;
        started.current = true;
        const start = performance.now();
        const duration = 1150;

        const step = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          setVal(target * eased);
          if (t < 1) {
            window.requestAnimationFrame(step);
          } else {
            setVal(target);
          }
        };

        window.requestAnimationFrame(step);
        observer.disconnect();
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [motionEnabled, target]);

  const formatted = motionEnabled
    ? val.toFixed(decimals)
    : target.toFixed(decimals);

  return (
    <span ref={ref}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
