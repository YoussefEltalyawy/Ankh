"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import Reveal from "./Reveal";
import { CONTACT_EMAIL, GITHUB_URL } from "./data";

const ITEMS = [
  {
    q: "Is Ankh really free?",
    a: "Yes. Ankh is free and open source. There are no paid tiers and no feature limits.",
  },
  {
    q: "What do I need to sign up?",
    a: "Just a Google account. Your tasks and notes are saved to your account, so they're there whenever you come back.",
  },
  {
    q: "Can I play my own music?",
    a: "Yes. Open the music drawer from the dock (or press M) and paste any Spotify playlist link.",
  },
  {
    q: "Can I change the Pomodoro lengths?",
    a: "Yes. Focus, short break and long break durations are all adjustable in Settings.",
  },
  {
    q: "Can I rearrange the dashboard?",
    a: "Drag and resize the Tasks, Notes and Timer cards however you like. Ankh remembers your layout in your browser.",
  },
  {
    q: "Does it work on my phone?",
    a: "Yes. On smaller screens the cards stack and the dock stays at the bottom, so everything is still one tap away.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" aria-labelledby="faq-title" className="scroll-mt-28 px-4 py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1.4fr]">
        <Reveal>
          <h2 id="faq-title" className="font-display text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
            Questions,
            <br />
            answered.
          </h2>
          <p className="mt-5 max-w-sm text-base text-white/60">
            Something else? Email{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-white underline decoration-white/30 underline-offset-4 hover:decoration-white">
              {CONTACT_EMAIL}
            </a>{" "}
            or open an issue on{" "}
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="text-white underline decoration-white/30 underline-offset-4 hover:decoration-white">
              GitHub
            </a>
            .
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="space-y-3">
            {ITEMS.map((item, i) => {
              const isOpen = open === i;
              return (
                <div
                  key={item.q}
                  className={`rounded-2xl border backdrop-blur-xl transition-colors duration-300 ${
                    isOpen ? "border-white/15 bg-white/[0.09]" : "border-white/10 bg-white/[0.05] hover:bg-white/[0.07]"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                  >
                    <span className="text-base font-semibold text-white sm:text-[17px]">{item.q}</span>
                    <Plus className={`h-5 w-5 shrink-0 text-white/60 transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`} />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-5 text-[15px] leading-relaxed text-white/65 sm:px-6">{item.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
