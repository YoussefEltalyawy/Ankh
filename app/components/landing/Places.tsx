"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useTheme } from "next-themes";
import Eyebrow from "./Eyebrow";
import Reveal from "./Reveal";
import BrowserFrame from "./BrowserFrame";
import { LANDING_THEMES } from "./data";

const INTERVAL = 5000;

export default function Places() {
  const { setTheme } = useTheme();
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto || reduce) return;
    const t = setTimeout(() => setIndex((i) => (i + 1) % LANDING_THEMES.length), INTERVAL);
    return () => clearTimeout(t);
  }, [auto, index, reduce]);

  const select = (i: number) => {
    setAuto(false);
    setIndex(i);
    setTheme(LANDING_THEMES[i].id);
  };

  const theme = LANDING_THEMES[index];

  return (
    <section id="places" className="scroll-mt-24 px-3 pb-24 sm:px-4 sm:pb-36">
      <div className="mx-auto max-w-6xl px-2 text-center">
        <Reveal>
          <Eyebrow>Six places</Eyebrow>
          <h2 className="mt-4 font-display text-[34px] font-semibold leading-[1.05] tracking-[-0.035em] text-[#16130f] sm:text-[52px]">
            Pick where you work today.
          </h2>
          <p className="mx-auto mt-4 max-w-md text-[15px] leading-relaxed text-[#6b6459]">
            Each theme is a hand-painted Egyptian scene. Pick one here and your dashboard opens there.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mx-auto mt-10 flex max-w-full gap-1 overflow-x-auto rounded-full bg-[#f3efe8] p-1 [scrollbar-width:none] sm:inline-flex [&::-webkit-scrollbar]:hidden">
            {LANDING_THEMES.map((t, i) => (
              <button
                key={t.id}
                type="button"
                onClick={() => select(i)}
                aria-pressed={i === index}
                className={`relative shrink-0 overflow-hidden whitespace-nowrap rounded-full px-4 py-2 text-[13px] font-medium transition-colors ${
                  i === index ? "text-[#16130f]" : "text-[#7a7266] hover:text-[#16130f]"
                }`}
              >
                {i === index && (
                  <motion.span layoutId="place-pill" className="absolute inset-0 rounded-full bg-white shadow-sm" transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}>
                    {auto && (
                      <motion.span
                        key={index}
                        className="absolute bottom-0 left-3 right-3 h-[2px] origin-left rounded-full"
                        style={{ backgroundColor: t.accent }}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: reduce ? 0 : 1 }}
                        transition={{ duration: INTERVAL / 1000, ease: "linear" }}
                      />
                    )}
                  </motion.span>
                )}
                <span className="relative">{t.name}</span>
              </button>
            ))}
          </div>
        </Reveal>
      </div>

      <Reveal delay={0.15}>
        <div className="relative mx-auto mt-10 max-w-[1300px] overflow-hidden rounded-[28px] px-4 pt-10 sm:rounded-[40px] sm:px-16 sm:pt-16">
          <AnimatePresence initial={false}>
            <motion.div
              key={theme.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.9 }}
              className="absolute inset-0"
              style={{ background: `linear-gradient(180deg, ${theme.accent}33 0%, ${theme.accent}14 60%, #fffdf9 100%)` }}
            />
          </AnimatePresence>
          <BrowserFrame className="relative mx-auto max-w-[1100px] translate-y-px rounded-b-none sm:rounded-b-none">
            <div className="relative aspect-[16/10]">
              <AnimatePresence initial={false}>
                <motion.div key={theme.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.7 }} className="absolute inset-0">
                  <Image src={theme.dashboard} alt={`The Ankh dashboard in the ${theme.name} theme`} fill sizes="(min-width: 1100px) 1100px, 92vw" className="object-cover" />
                </motion.div>
              </AnimatePresence>
            </div>
          </BrowserFrame>
        </div>
      </Reveal>
    </section>
  );
}
