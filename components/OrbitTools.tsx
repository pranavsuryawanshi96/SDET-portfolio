"use client";
import { motion, useReducedMotion } from "framer-motion";
import { orbitTools } from "@/data/content";

// Tool tiles orbit a glowing "test runner" core.
// The ring rotates; each tile counter-rotates so its label stays upright.
export default function OrbitTools() {
  const reduce = useReducedMotion();
  const spin = reduce ? {} : { rotate: 360 };
  const counter = reduce ? {} : { rotate: -360 };
  const t = { duration: 60, repeat: Infinity, ease: "linear" as const };

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[520px]" aria-hidden="true">
      <div className="absolute inset-[4%] rounded-full border border-orange/15" />
      <div className="absolute inset-[22%] rounded-full border border-dashed border-orange/25" />

      <div className="absolute left-1/2 top-1/2 flex h-[28%] w-[28%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center gap-1 rounded-[28%] border border-orange/40 bg-gradient-to-br from-orange/35 to-pink/35 shadow-[0_0_80px_rgba(236,72,153,0.45)]">
        <span className="font-mono text-[11px] text-ink sm:text-[13px]">test runner</span>
        <span className="text-lg font-bold text-peach sm:text-3xl">✓ 100%</span>
      </div>

      <motion.div className="absolute inset-0" animate={spin} transition={t}>
        {orbitTools.map((tool, i) => {
          const angle = (i / orbitTools.length) * Math.PI * 2 - Math.PI / 2;
          const r = 46; // % from centre
          const left = 50 + r * Math.cos(angle);
          const top = 50 + r * Math.sin(angle);
          return (
            <div
              key={tool.name}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${left}%`, top: `${top}%` }}
            >
              <motion.div
                animate={counter}
                transition={t}
                whileHover={{ scale: 1.12 }}
                className="flex h-14 w-14 flex-col items-center justify-center gap-0.5 rounded-2xl border border-orange/30 bg-tile/90 shadow-[0_0_24px_rgba(249,115,22,0.18)] sm:h-[72px] sm:w-[72px]"
              >
                {/* TODO: swap the letters for the real tool logos (e.g. from simpleicons.org) */}
                <span className="text-base font-bold sm:text-xl">{tool.short}</span>
                <span className="hidden text-[9px] text-ink-3 sm:block">{tool.name}</span>
              </motion.div>
            </div>
          );
        })}
      </motion.div>
    </div>
  );
}
