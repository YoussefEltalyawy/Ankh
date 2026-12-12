"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";

const LINES = [
  "Twelve tabs open. Nothing done.",
  "A to-do app here, a timer there.",
  "Music somewhere in another window.",
  "Tools that feel like spreadsheets.",
];

function Line({ text, index, total, progress }: { text: string; index: number; total: number; progress: MotionValue<number> }) {
  const start = index / (total + 1);
  const end = (index + 1) / (total + 1);
  const opacity = useTransform(progress, [start, end], [0.18, 1]);
  const x = useTransform(progress, [start, end], [-12, 0]);
  return (
    <motion.p style={{ opacity, x }} className="font-display text-3xl font-semibold tracking-[-0.03em] text-white sm:text-5xl md:text-6xl">
      {text}
    </motion.p>
  );
}

export default function PainPoints() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.75", "end 0.45"] });
  const finalOpacity = useTransform(scrollYProgress, [0.78, 1], [0, 1]);
  const finalY = useTransform(scrollYProgress, [0.78, 1], [20, 0]);

  return (
    <section aria-label="Why Ankh" className="px-4 py-32 sm:py-44">
      <div ref={ref} className="mx-auto max-w-5xl">
        <p className="mb-8 text-sm font-medium uppercase tracking-[0.2em] text-white/45">Sound familiar?</p>
        <div className="space-y-3 sm:space-y-4">
          {LINES.map((line, i) => (
            <Line key={line} text={line} index={i} total={LINES.length} progress={scrollYProgress} />
          ))}
        </div>
        <motion.p
          style={{ opacity: finalOpacity, y: finalY }}
          className="mt-12 font-display text-3xl font-semibold tracking-[-0.03em] text-[var(--accent)] transition-colors duration-700 sm:text-5xl md:text-6xl"
        >
          Ankh puts it all in one calm tab.
        </motion.p>
      </div>
    </section>
  );
}
