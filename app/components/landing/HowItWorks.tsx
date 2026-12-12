"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Eyebrow from "./Eyebrow";
import Reveal from "./Reveal";

const STEPS = [
  {
    title: "Sign in with Google",
    body: "One click. No setup and nothing to install. Your tasks and notes are saved to your account.",
    src: "/landing/crop-signin.webp",
    w: 1080,
    h: 900,
  },
  {
    title: "Pick a place",
    body: "Choose one of six Egyptian scenes in Settings. Ankh remembers it for next time.",
    src: "/landing/crop-themes.webp",
    w: 720,
    h: 600,
  },
  {
    title: "Press start",
    body: "Pick a task, start a focus block and put on a playlist. That's the whole routine.",
    src: "/landing/crop-pomodoro.webp",
    w: 992,
    h: 976,
  },
];

const INTERVAL = 5000;

export default function HowItWorks() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto || reduce) return;
    const t = setTimeout(() => setActive((i) => (i + 1) % STEPS.length), INTERVAL);
    return () => clearTimeout(t);
  }, [active, auto, reduce]);

  const step = STEPS[active];

  return (
    <section id="how" className="scroll-mt-24 px-5 pb-24 sm:pb-36">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <Eyebrow>How it works</Eyebrow>
          <h2 className="mt-4 font-display text-[34px] font-semibold leading-[1.05] tracking-[-0.035em] text-[#16130f] sm:text-[52px]">
            Sign in. Pick a place.
            <br />
            Press start.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.4fr)] lg:gap-10">
          <ol className="flex flex-col gap-2">
            {STEPS.map((s, i) => (
              <li key={s.title}>
                <button
                  type="button"
                  onClick={() => {
                    setAuto(false);
                    setActive(i);
                  }}
                  className={`relative w-full overflow-hidden rounded-2xl p-5 text-left transition-colors duration-300 ${
                    i === active ? "bg-[#f6f1e8]" : "hover:bg-[#faf7f2]"
                  }`}
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-[12px] text-[#a59c8e]">0{i + 1}</span>
                    <span className={`text-[17px] font-semibold ${i === active ? "text-[#16130f]" : "text-[#7a7266]"}`}>{s.title}</span>
                  </div>
                  <AnimatePresence initial={false}>
                    {i === active && (
                      <motion.p
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35 }}
                        className="overflow-hidden pl-8 text-[14px] leading-relaxed text-[#6b6459]"
                      >
                        <span className="block pt-2">{s.body}</span>
                      </motion.p>
                    )}
                  </AnimatePresence>
                  {i === active && auto && (
                    <motion.span
                      key={active}
                      className="absolute bottom-0 left-5 right-5 h-[2px] origin-left rounded-full bg-[#C0A062]"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: reduce ? 0 : 1 }}
                      transition={{ duration: INTERVAL / 1000, ease: "linear" }}
                    />
                  )}
                </button>
              </li>
            ))}
          </ol>

          <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-[28px] bg-[linear-gradient(160deg,#cfe6f6_0%,#f3e4d2_70%,#fdf6ec_100%)]">
            <AnimatePresence mode="wait">
              <motion.div
                key={step.src}
                initial={{ opacity: 0, y: 24, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -16, scale: 0.98 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="relative h-[78%] overflow-hidden rounded-2xl shadow-[0_40px_80px_-30px_rgba(60,40,10,0.5)] ring-1 ring-black/5"
                style={{ aspectRatio: `${step.w} / ${step.h}` }}
              >
                <Image src={step.src} alt={step.title} fill sizes="(min-width: 1024px) 600px, 90vw" className="object-cover" />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
