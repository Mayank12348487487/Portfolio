"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

interface MotionContextValue {
  motionEnabled: boolean;
  toggleMotion: () => void;
  enableMotion: () => void;
  scrollProgress: number;
}

const MotionContext = createContext<MotionContextValue>({
  motionEnabled: true,
  toggleMotion: () => {},
  enableMotion: () => {},
  scrollProgress: 0,
});

export function MotionProvider({ children }: { children: ReactNode }) {
  const [motionEnabled, setMotionEnabled] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let rafId = 0;
    if (mq.matches) {
      rafId = window.requestAnimationFrame(() => setMotionEnabled(false));
    }
    const onChange = (e: MediaQueryListEvent) => {
      setMotionEnabled(!e.matches);
    };
    mq.addEventListener("change", onChange);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      mq.removeEventListener("change", onChange);
    };
  }, []);

  useEffect(() => {
    const updateProgress = () => {
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / maxScroll)));
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  useEffect(() => {
    if (!motionEnabled) return;
    let rafId = 0;
    let lenisInstance: { raf: (t: number) => void; destroy: () => void } | null =
      null;

    import("lenis")
      .then((mod) => {
        const Lenis = mod.default;
        const lenis = new Lenis({
          duration: 1.15,
          smoothWheel: true,
        });
        lenisInstance = lenis;

        const raf = (time: number) => {
          lenis.raf(time);
          rafId = window.requestAnimationFrame(raf);
        };
        rafId = window.requestAnimationFrame(raf);
      })
      .catch(() => {
        // Native smooth scrolling fallback
      });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      if (lenisInstance) lenisInstance.destroy();
    };
  }, [motionEnabled]);

  const toggleMotion = () => setMotionEnabled((prev) => !prev);
  const enableMotion = () => setMotionEnabled(true);

  return (
    <MotionContext.Provider
      value={{ motionEnabled, toggleMotion, enableMotion, scrollProgress }}
    >
      <div
        aria-hidden="true"
        className="scroll-progress"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />
      {children}
    </MotionContext.Provider>
  );
}

export function useMotionPreference() {
  return useContext(MotionContext);
}
