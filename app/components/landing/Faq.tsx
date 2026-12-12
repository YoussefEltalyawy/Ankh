"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import Reveal from "./Reveal";
import Eyebrow from "./Eyebrow";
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
    <section id="faq" aria-labelledby="faq-title" className="scroll-mt-24 px-5 py-24 sm:py-36">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
        <Reveal>
          <Eyebrow>FAQ</Eyebrow>
          <h2 id="faq-title" className="mt-4 font-display text-[34px] font-semibold leading-[1.05] tracking-[-0.035em] text-[#16130f] sm:text-[52px]">
            Questions,
            <br />
            answered.
          </h2>
          <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-[#6b6459]">
            Something else? Email{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="font-medium text-[#16130f] underline decoration-black/20 underline-offset-4 hover:decoration-black">
              {CONTACT_EMAIL}
            </a>{" "}
            or open an issue on{" "}
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-[#16130f] underline decoration-black/20 underline-offset-4 hover:decoration-black">
              GitHub
            </a>
            .
          </p>
        </Reveal>

        <div className="flex flex-col gap-2.5">
          {ITEMS.map((item, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={item.q} delay={i * 0.03}>
                <div className={`rounded-2xl ring-1 transition-colors duration-300 ${isOpen ? "bg-white ring-black/[0.08] shadow-[0_12px_30px_-18px_rgba(60,40,10,0.3)]" : "bg-[#faf7f2] ring-transparent hover:ring-black/[0.06]"}`}>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="text-[15px] font-medium text-[#16130f]">{item.q}</span>
                    <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${isOpen ? "rotate-45 bg-[#C0A062] text-white" : "bg-white text-[#16130f] ring-1 ring-black/10"}`}>
                      <Plus className="h-3.5 w-3.5" />
                    </span>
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
                        <p className="px-5 pb-5 text-[14px] leading-relaxed text-[#6b6459]">{item.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
