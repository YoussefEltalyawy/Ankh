"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import Eyebrow from "./Eyebrow";
import Reveal from "./Reveal";
import { Horizon } from "./LineArt";

const TEXT =
  "You don't need another system to manage your systems. You need one quiet place to work. Ankh keeps your tasks, notes, timer and music in a single tab, puts it somewhere worth looking at, then gets out of the way.";

const STATS = [
  { value: "6", label: "Egyptian places to work from" },
  { value: "1", label: "tab for tasks, notes, timer and music" },
  { value: "25:00", label: "focus blocks, with short and long breaks" },
  { value: "$0", label: "forever, and open source" },
];

function Word({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.22, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block whitespace-pre">
      {word}{" "}
    </motion.span>
  );
}

const STARS = Array.from({ length: 40 }, (_, i) => ({
  left: `${(i * 37) % 100}%`,
  top: `${(i * 53) % 60}%`,
  size: i % 5 === 0 ? 2 : 1,
}));

export default function Shift() {
  const textRef = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: textRef, offset: ["start 0.85", "end 0.45"] });
  const words = TEXT.split(" ");

  return (
    <section className="px-3 sm:px-4">
      <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[28px] bg-[linear-gradient(180deg,#0a1430_0%,#13265a_55%,#2a3f7a_100%)] px-6 pb-10 pt-20 sm:rounded-[40px] sm:px-14 sm:pb-14 sm:pt-28">
        <div aria-hidden className="absolute inset-0">
          {STARS.map((s, i) => (
            <span key={i} className="absolute rounded-full bg-white/60" style={{ left: s.left, top: s.top, width: s.size, height: s.size }} />
          ))}
          <div className="absolute right-[10%] top-14 h-14 w-14 rounded-full shadow-[inset_-10px_-4px_0_0_#f4e6c4] sm:h-20 sm:w-20 sm:shadow-[inset_-14px_-6px_0_0_#f4e6c4]" />
        </div>

        <div className="relative mx-auto max-w-5xl">
          <Eyebrow className="!text-white/50">The shift</Eyebrow>
          <p ref={textRef} className="mt-6 font-display text-[28px] font-medium leading-[1.18] tracking-[-0.025em] text-white sm:text-[44px]">
            {words.map((word, i) => (
              <Word key={i} word={word} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
            ))}
          </p>
        </div>

        <div className="relative mx-auto mt-20 grid max-w-5xl grid-cols-2 gap-3 sm:mt-28 lg:grid-cols-4">
          {STATS.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.06}>
              <div className="h-full rounded-2xl border border-white/10 bg-white/[0.06] px-5 py-7 text-center backdrop-blur-sm sm:py-9">
                <p className="font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl">{stat.value}</p>
                <p className="mx-auto mt-3 max-w-[180px] text-[13px] leading-snug text-white/60">{stat.label}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Horizon className="relative mt-14 w-full" stroke="rgba(244,230,196,0.28)" />
      </div>
    </section>
  );
}
