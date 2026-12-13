"use client";

import { Pause, Play } from "lucide-react";
import { useMotionPreference } from "@/components/MotionContext";

export function MotionControls() {
  const { motionEnabled, toggleMotion, enableMotion } = useMotionPreference();

  return (
    <>
      {!motionEnabled && (
        <button
          type="button"
          onClick={enableMotion}
          className="fixed bottom-5 left-[22px] z-40 min-h-[36px] rounded-[3px] border border-[#e4d6bd]/35 bg-[#0d0d0d]/85 px-3 py-2 font-mono-label text-[8px] text-[#d2c6ba] backdrop-blur-md transition-colors hover:border-[#ff8c59] hover:text-[#f1eee8]"
        >
          Enable live effects
        </button>
      )}

      <button
        type="button"
        onClick={toggleMotion}
        aria-pressed={motionEnabled}
        className="motion-toggle"
      >
        {motionEnabled ? (
          <>
            <Pause className="h-2.5 w-2.5" />
            <span>MOTION ON</span>
          </>
        ) : (
          <>
            <Play className="h-2.5 w-2.5" />
            <span>MOTION OFF</span>
          </>
        )}
      </button>
    </>
  );
}
