"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { DisciplinePerspective, profileData } from "@/data/profile";
import { useMotionPreference } from "@/components/MotionContext";
import { SignalText } from "@/components/MotionPrimitives";

function DisciplineCanvas({
  mode,
  motionEnabled,
}: {
  mode: DisciplinePerspective["id"];
  motionEnabled: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!motionEnabled) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
    };
    resize();

    let rafId = 0;
    let t = 0;

    const render = () => {
      const w = canvas.width;
      const h = canvas.height;
      const cx = w * 0.5;
      const cy = h * 0.5;
      const scale = Math.min(w, h);
      ctx.clearRect(0, 0, w, h);

      const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, scale * 0.45);
      glow.addColorStop(0, "rgba(255, 140, 89, 0.08)");
      glow.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      if (mode === "build") {
        const cols = 30;
        const rows = 26;
        const spacing = (scale * 0.68) / cols;
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const nx = c - cols / 2;
            const ny = r - rows / 2;
            const waveZ =
              Math.sin(nx * 0.28 + t * 1.4) * 14 +
              Math.cos(ny * 0.28 + t * 1.1) * 14;
            const px = cx + nx * spacing;
            const py = cy + ny * spacing * 0.9 + waveZ * dpr * 0.55;
            const alpha = 0.25 + ((waveZ + 28) / 56) * 0.55;
            ctx.fillStyle =
              waveZ > 16
                ? `rgba(255, 140, 89, ${alpha})`
                : `rgba(241, 238, 232, ${alpha})`;
            ctx.beginPath();
            ctx.arc(px, py, 1.35 * dpr, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      } else if (mode === "teach") {
        const rings = 14;
        for (let ring = 1; ring <= rings; ring++) {
          const radius = (ring / rings) * scale * 0.38;
          const count = ring * 8;
          for (let i = 0; i < count; i++) {
            const angle =
              (i / count) * Math.PI * 2 + t * (0.28 + (rings - ring) * 0.02);
            const pulse = Math.sin(t * 2.2 - ring * 0.55) * 4 * dpr;
            const px = cx + Math.cos(angle) * (radius + pulse);
            const py = cy + Math.sin(angle) * (radius + pulse) * 0.88;
            const alpha = 0.22 + (1 - ring / (rings + 2)) * 0.65;
            ctx.fillStyle =
              ring % 4 === 0
                ? `rgba(255, 140, 89, ${alpha})`
                : `rgba(241, 238, 232, ${alpha})`;
            ctx.beginPath();
            ctx.arc(px, py, 1.3 * dpr, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      } else {
        const points = 420;
        const radius = scale * 0.34;
        for (let i = 0; i < points; i++) {
          const phi = Math.acos(1 - (2 * (i + 0.5)) / points);
          const theta = Math.PI * (1 + Math.sqrt(5)) * i + t * 0.35;
          const x = Math.sin(phi) * Math.cos(theta);
          const y = Math.cos(phi);
          const z = Math.sin(phi) * Math.sin(theta);

          const depth = (z + 1) * 0.5;
          const px = cx + x * radius;
          const py = cy + y * radius;
          const alpha = 0.14 + depth * 0.72;
          ctx.fillStyle =
            i % 9 === 0
              ? `rgba(255, 140, 89, ${alpha})`
              : `rgba(241, 238, 232, ${alpha})`;
          ctx.beginPath();
          ctx.arc(px, py, (0.9 + depth * 1.1) * dpr, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      t += 0.016;
      rafId = window.requestAnimationFrame(render);
    };

    render();
    window.addEventListener("resize", resize);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [mode, motionEnabled]);

  if (!motionEnabled) {
    return (
      <div className="flex h-[290px] w-full items-center justify-center sm:h-[340px]">
        {mode === "build" && (
          <svg viewBox="0 0 220 220" className="h-56 w-56 opacity-75">
            {[26, 52, 78, 104].map((inset, i) => (
              <rect
                key={inset}
                x={inset}
                y={inset}
                width={220 - inset * 2}
                height={220 - inset * 2}
                fill="none"
                stroke={i === 2 ? "#ff8c59" : "#f1eee8"}
                strokeOpacity={0.35}
                strokeWidth="1"
              />
            ))}
          </svg>
        )}
        {mode === "teach" && (
          <svg viewBox="0 0 220 220" className="h-56 w-56 opacity-75">
            {[28, 48, 68, 88].map((r, i) => (
              <circle
                key={r}
                cx="110"
                cy="110"
                r={r}
                fill="none"
                stroke={i === 1 ? "#ff8c59" : "#f1eee8"}
                strokeOpacity={0.35}
                strokeWidth="1"
              />
            ))}
          </svg>
        )}
        {mode === "connect" && (
          <svg viewBox="0 0 220 220" className="h-56 w-56 opacity-75">
            <circle cx="110" cy="110" r="82" fill="none" stroke="#f1eee8" strokeOpacity="0.3" />
            <ellipse cx="110" cy="110" rx="82" ry="34" fill="none" stroke="#ff8c59" strokeOpacity="0.4" />
            <ellipse cx="110" cy="110" rx="34" ry="82" fill="none" stroke="#f1eee8" strokeOpacity="0.3" />
          </svg>
        )}
      </div>
    );
  }

  return (
    <canvas
      ref={canvasRef}
      aria-label={`${mode} interactive particle diagram`}
      className="h-[290px] w-full sm:h-[340px]"
    />
  );
}

export function DisciplineWidget({
  initialMode = "build",
  reversed = false,
  headerLeft = "THREE DISCIPLINES. ONE PERSPECTIVE.",
}: {
  initialMode?: DisciplinePerspective["id"];
  reversed?: boolean;
  headerLeft?: string;
}) {
  const [activeId, setActiveId] = useState<DisciplinePerspective["id"]>(initialMode);
  const { motionEnabled } = useMotionPreference();

  const current =
    profileData.disciplines.find((d) => d.id === activeId) ??
    profileData.disciplines[0];

  const visualBlock = (
    <div>
      <DisciplineCanvas mode={current.id} motionEnabled={motionEnabled} />
      <p className="mt-2 text-center font-mono-label text-[9px] tracking-[2px] text-[#9d9d9d]">
        {current.caption}
      </p>
    </div>
  );

  const controlsBlock = (
    <div>
      <div className="grid grid-cols-3 gap-2.5">
        {profileData.disciplines.map((item) => {
          const isActive = item.id === current.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveId(item.id)}
              className={`flex h-11 items-center justify-between border px-3.5 text-[12px] transition-colors sm:text-[13px] ${
                isActive
                  ? "border-[#f1eee8] bg-[#f1eee8] font-medium text-[#030303]"
                  : "border-[#5f503e] bg-transparent text-[#c4b7a7] hover:border-[#ff8c59] hover:text-[#f1eee8]"
              }`}
            >
              <SignalText text={item.buttonLabel} />
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={motionEnabled ? { opacity: 0, y: 10 } : false}
          animate={{ opacity: 1, y: 0 }}
          exit={motionEnabled ? { opacity: 0, y: -8 } : undefined}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        >
          <h3 className="font-display mt-6 text-[32px] leading-[1.08] tracking-[-0.02em] text-[#f1eee8] sm:text-[36px]">
            {current.headline}
          </h3>
          <p className="mt-2 text-[14px] leading-[1.7] text-[#aaa9a4]">
            {current.description}
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
            <a
              href={current.ctaHref}
              onClick={(e) => {
                if (current.ctaHref.startsWith("#")) {
                  e.preventDefault();
                  document
                    .getElementById(current.ctaHref.slice(1))
                    ?.scrollIntoView({ behavior: "smooth" });
                }
              }}
              className="text-link"
            >
              <SignalText text={current.ctaLabel} />
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <span className="font-mono-label text-[9px] text-[#8b857e]">
              Choose a perspective.
            </span>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );

  return (
    <div className="w-full">
      <div className="flex items-center justify-between border-t border-[var(--line)] pt-4 font-mono-label text-[9px] text-[#9d9d9d]">
        <span>{headerLeft}</span>
        <span className="text-[#f1eee8]">{current.index}</span>
      </div>

      {reversed ? (
        <div className="mt-6 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">{controlsBlock}</div>
          <div className="lg:col-span-6">{visualBlock}</div>
        </div>
      ) : (
        <div className="mt-4">
          {visualBlock}
          <div className="mt-6">{controlsBlock}</div>
        </div>
      )}
    </div>
  );
}
