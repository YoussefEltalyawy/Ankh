"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import Reveal from "./Reveal";

const STOPS = [
  {
    key: "tasks",
    icon: "/task-icon2.svg",
    label: "Tasks",
    caption: "Your list, always one tap away.",
    shot: "/landing/stopwatch.webp",
    alt: "Ankh dashboard in Cairo's Late Drive with Tasks, Notes and a running stopwatch",
  },
  {
    key: "notes",
    icon: "/note-icon.png",
    label: "Notes",
    caption: "Quick notes beside your tasks.",
    shot: "/landing/dash-cozyDamietta.webp",
    alt: "Ankh dashboard in Cozy Damietta showing the Notes card",
  },
  {
    key: "timer",
    icon: "/timer-icon.svg",
    label: "Timer",
    caption: "Pomodoro focus, linked to a task.",
    shot: "/landing/pomodoro.webp",
    alt: "Ankh Pomodoro timer counting down while working on a task",
  },
  {
    key: "music",
    icon: "/music-icon.png",
    label: "Music",
    caption: "A Spotify drawer slides in from the side.",
    shot: "/landing/music.webp",
    alt: "Ankh music drawer with an embedded Spotify playlist",
  },
  {
    key: "settings",
    icon: "/settings-icon.svg",
    label: "Settings",
    caption: "Themes, Pomodoro lengths and your stats.",
    shot: "/landing/themes-panel.webp",
    alt: "Ankh settings drawer showing the six workspace themes",
  },
];

export default function DockTour() {
  const [active, setActive] = useState(0);
  const stop = STOPS[active];

  return (
    <section aria-labelledby="dock-title" className="px-4 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 id="dock-title" className="font-display text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl md:text-6xl">
            One dock runs it all.
          </h2>
          <p className="mt-5 text-base text-white/60 sm:text-lg">Tap through the same dock you&apos;ll use every day.</p>
        </Reveal>

        <Reveal className="mt-14">
          <div className="relative rounded-[22px] border border-white/15 bg-white/[0.06] p-1.5 shadow-[0_40px_120px_-30px_rgba(0,0,0,0.8)] backdrop-blur-xl sm:rounded-[30px] sm:p-2.5">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[16px] sm:rounded-[22px]">
              <AnimatePresence initial={false}>
                <motion.div
                  key={stop.key}
                  initial={{ opacity: 0, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <Image src={stop.shot} alt={stop.alt} fill sizes="(max-width: 1200px) 100vw, 1152px" className="object-cover" />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center gap-4">
            <div className="rounded-2xl border border-[rgba(255,255,255,.1)] bg-[rgba(255,255,255,0.09)] p-2 backdrop-blur-[3.5px] sm:rounded-[30px] sm:p-3 md:p-4">
              <div role="tablist" aria-label="Dock" className="flex flex-row items-center gap-1.5 sm:gap-3 md:gap-4">
                {STOPS.map((s, i) => {
                  const isActive = i === active;
                  return (
                    <button
                      key={s.key}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={s.label}
                      onClick={() => setActive(i)}
                      onMouseEnter={() => setActive(i)}
                      className={`rounded-xl border border-[rgba(255,255,255,0.29)] px-[12px] py-[8px] backdrop-blur-[2px] transition-all duration-300 hover:-translate-y-1 hover:bg-[rgba(255,255,255,0.15)] sm:rounded-2xl sm:px-6 sm:py-4 ${
                        isActive ? "-translate-y-1 bg-[rgba(255,255,255,0.18)]" : "bg-[rgba(255,255,255,0.08)]"
                      }`}
                    >
                      <Image
                        src={s.icon}
                        alt=""
                        width={32}
                        height={32}
                        className="h-6 w-6 sm:h-7 sm:w-7 md:h-8 md:w-8"
                        style={{
                          filter: isActive
                            ? "invert(50%) sepia(100%) saturate(240%) hue-rotate(10deg) brightness(1.2)"
                            : "",
                        }}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
            <AnimatePresence mode="wait">
              <motion.p
                key={stop.key}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
                className="text-sm text-white/65"
              >
                <span className="font-semibold text-white">{stop.label}</span> · {stop.caption}
              </motion.p>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
