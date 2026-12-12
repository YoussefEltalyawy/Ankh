"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";
import CtaButton from "./CtaButton";
import { Eyebrow } from "./Glass";
import type { LandingTheme } from "./data";
import { LANDING_THEMES } from "./data";

interface HeroProps {
  isAuthenticated: boolean;
  theme: LandingTheme;
  onSelectTheme: (index: number) => void;
  onPreviewTheme: (index: number) => void;
}

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero({ isAuthenticated, theme, onSelectTheme, onPreviewTheme }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { amount: 0.4 });
  const reduceMotion = useReducedMotion();
  const [autoplay, setAutoplay] = useState(true);

  useEffect(() => {
    if (!autoplay || !inView || reduceMotion) return;
    const id = window.setInterval(() => {
      const current = LANDING_THEMES.findIndex((t) => t.id === theme.id);
      onPreviewTheme((current + 1) % LANDING_THEMES.length);
    }, 5000);
    return () => window.clearInterval(id);
  }, [autoplay, inView, reduceMotion, theme.id, onPreviewTheme]);

  const pick = (index: number) => {
    setAutoplay(false);
    onSelectTheme(index);
  };
  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ["start end", "start 0.25"],
  });
  const rotateX = useTransform(scrollYProgress, [0, 1], [22, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.88, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [40, 0]);

  return (
    <section ref={sectionRef} className="relative px-4 pt-36 sm:pt-44">
      <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease }}>
          <Eyebrow>Free and open source · 6 Egyptian themes</Eyebrow>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.9, delay: 0.1, ease }}
          className="mt-7 font-display text-[44px] font-semibold leading-[1.02] tracking-[-0.035em] text-white sm:text-6xl md:text-[80px]"
        >
          Deep work,
          <br />
          <span className="text-white/55">somewhere beautiful.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease }}
          className="mt-6 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg"
        >
          Ankh puts your tasks, notes, a Pomodoro timer and your Spotify playlists on one glass
          dashboard, set against hand-painted Egyptian landscapes.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35, ease }}
          className="mt-9 flex flex-col items-center gap-3 sm:flex-row"
        >
          <CtaButton isAuthenticated={isAuthenticated} />
          <a
            href="#features"
            className="inline-flex items-center rounded-xl border border-white/15 bg-white/[0.06] px-6 py-3.5 text-[15px] font-medium text-white backdrop-blur-md transition-colors hover:bg-white/[0.12]"
          >
            See what&apos;s inside
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease }}
          className="mt-12 flex flex-col items-center gap-3"
        >
          <div
            role="radiogroup"
            aria-label="Preview a theme"
            className="flex items-center gap-1.5 rounded-2xl border border-white/10 bg-white/[0.06] p-1.5 backdrop-blur-xl"
          >
            {LANDING_THEMES.map((t, i) => {
              const active = t.id === theme.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  aria-label={t.name}
                  onClick={() => pick(i)}
                  className={`relative h-9 w-9 overflow-hidden rounded-xl transition-all duration-300 sm:h-10 sm:w-14 ${
                    active ? "ring-2 ring-[var(--accent)] ring-offset-2 ring-offset-black/60" : "opacity-60 hover:opacity-100"
                  }`}
                >
                  <Image src={t.wallpaper} alt="" fill sizes="56px" className="object-cover" />
                </button>
              );
            })}
          </div>
          <AnimatePresence mode="wait">
            <motion.p
              key={theme.id}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.3 }}
              className="text-xs text-white/55"
            >
              Previewing <span className="text-[var(--accent)]">{theme.name}</span>
            </motion.p>
          </AnimatePresence>
        </motion.div>
      </div>

      <div ref={frameRef} className="relative mx-auto mt-14 max-w-[340px] [perspective:1600px] sm:max-w-6xl">
        <div
          aria-hidden
          className="absolute -inset-x-10 -top-10 bottom-0 rounded-[60px] opacity-50 blur-[90px] transition-colors duration-1000"
          style={{ background: `radial-gradient(60% 50% at 50% 30%, ${theme.accent}55, transparent 70%)` }}
        />
        <motion.div
          style={{ rotateX, scale, y, transformOrigin: "50% 0%" }}
          className="relative rounded-[22px] border border-white/15 bg-white/[0.06] p-1.5 shadow-[0_40px_120px_-30px_rgba(0,0,0,0.8)] backdrop-blur-xl sm:rounded-[30px] sm:p-2.5"
        >
          <div className="relative aspect-[390/844] overflow-hidden rounded-[16px] sm:aspect-[16/10] sm:rounded-[22px]">
            <AnimatePresence initial={false}>
              <motion.div
                key={theme.id}
                initial={{ opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9, ease }}
                className="absolute inset-0"
              >
                <Image
                  src={theme.dashboard}
                  alt={`The Ankh dashboard in the ${theme.name} theme, with Tasks, Notes and Stopwatch cards and the dock`}
                  fill
                  priority={theme.id === LANDING_THEMES[0].id}
                  sizes="(max-width: 640px) 1px, (max-width: 1200px) 100vw, 1152px"
                  className="hidden object-cover sm:block"
                />
                <Image
                  src={theme.mobileDashboard}
                  alt={`The Ankh dashboard on a phone in the ${theme.name} theme`}
                  fill
                  sizes="(max-width: 640px) 100vw, 1px"
                  className="object-cover sm:hidden"
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
