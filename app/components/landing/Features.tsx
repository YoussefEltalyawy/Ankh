"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { GlassCard } from "./Glass";
import Reveal from "./Reveal";

interface Feature {
  title: string;
  body: string;
  image: string;
  alt: string;
  className: string;
  imageClass: string;
}

const FEATURES: Feature[] = [
  {
    title: "Tasks, sorted by what matters",
    body: "Tag tasks High, Medium or Low, then search, filter and drag them into the order you'll actually work in.",
    image: "/landing/crop-tasks.webp",
    alt: "Ankh Tasks card with priority labels",
    className: "md:col-span-3",
    imageClass: "aspect-[496/488]",
  },
  {
    title: "Stopwatch and Pomodoro",
    body: "Run a free stopwatch or 25-minute Pomodoro cycles with short and long breaks, linked to the task you're on.",
    image: "/landing/crop-pomodoro.webp",
    alt: "Ankh Pomodoro card counting down a focus session",
    className: "md:col-span-3",
    imageClass: "aspect-[496/488]",
  },
  {
    title: "Notes for loose thoughts",
    body: "Jot it down, keep moving. Search and edit later.",
    image: "/landing/crop-notes.webp",
    alt: "Ankh Notes card",
    className: "md:col-span-2",
    imageClass: "aspect-[496/488]",
  },
  {
    title: "Your Spotify, built in",
    body: "Paste any playlist link and it plays right inside the music drawer.",
    image: "/landing/crop-music.webp",
    alt: "Ankh music drawer with an embedded Spotify playlist",
    className: "md:col-span-2",
    imageClass: "aspect-[496/488] object-top",
  },
  {
    title: "See your focus add up",
    body: "Completion rate, focus time, streaks and a weekly view.",
    image: "/landing/crop-stats.webp",
    alt: "Ankh productivity stats panel",
    className: "md:col-span-2",
    imageClass: "aspect-[496/488] object-top",
  },
];

const SHORTCUTS = [
  { keys: ["1"], label: "Tasks", match: "1" },
  { keys: ["2"], label: "Notes", match: "2" },
  { keys: ["3"], label: "Timer", match: "3" },
  { keys: ["M"], label: "Music", match: "m" },
  { keys: ["⌘", ","], label: "Settings", match: "," },
  { keys: ["Esc"], label: "Close", match: "escape" },
];

function Shortcuts() {
  const [pressed, setPressed] = useState<string | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest("input, textarea, [contenteditable]")) return;
      const key = e.key.toLowerCase();
      if (SHORTCUTS.some((s) => s.match === key)) {
        setPressed(key);
        window.setTimeout(() => setPressed((p) => (p === key ? null : p)), 450);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <GlassCard className="p-6 sm:p-8 md:col-span-6">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-sm">
          <h3 className="font-display text-2xl font-semibold tracking-tight text-white">Hands stay on the keyboard</h3>
          <p className="mt-2 text-[15px] leading-relaxed text-white/60">
            Every card and drawer has a shortcut. Try them here: press 1, 2, 3 or M.
          </p>
        </div>
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
          {SHORTCUTS.map((s) => {
            const isOn = pressed === s.match;
            return (
              <div key={s.label} className="flex flex-col items-center gap-2.5">
                <div className="flex gap-1">
                  {s.keys.map((k) => (
                    <kbd
                      key={k}
                      className={`flex h-12 min-w-12 items-center justify-center rounded-xl border px-3 font-manrope text-base font-semibold transition-all duration-200 ${
                        isOn
                          ? "translate-y-0.5 border-[var(--accent)] bg-[var(--accent)]/25 text-white shadow-[0_0_30px_-4px_var(--accent)]"
                          : "border-white/15 bg-white/[0.07] text-white/85 shadow-[inset_0_-3px_0_rgba(255,255,255,0.06)]"
                      }`}
                    >
                      {k}
                    </kbd>
                  ))}
                </div>
                <span className={`text-xs transition-colors ${isOn ? "text-white" : "text-white/50"}`}>{s.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </GlassCard>
  );
}

export default function Features() {
  return (
    <section id="features" aria-labelledby="features-title" className="scroll-mt-28 px-4 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 id="features-title" className="font-display text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl md:text-6xl">
            Everything you need.
            <br />
            <span className="text-white/55">Nothing that nags.</span>
          </h2>
          <p className="mt-5 text-base text-white/60 sm:text-lg">
            Three cards and a dock. Drag them, resize them, hide what you don&apos;t need. Your layout is remembered.
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-4 md:grid-cols-6">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={(i % 3) * 0.08} className={f.className}>
              <GlassCard className="flex h-full flex-col p-3">
                <div className="relative overflow-hidden rounded-[18px]">
                  <Image
                    src={f.image}
                    alt={f.alt}
                    width={992}
                    height={976}
                    sizes="(max-width: 768px) 100vw, 560px"
                    className={`w-full object-cover transition-transform duration-700 ease-out group-hover/glass:scale-[1.03] ${f.imageClass}`}
                  />
                </div>
                <div className="px-3 pb-3 pt-5">
                  <h3 className="font-display text-xl font-semibold tracking-tight text-white sm:text-2xl">{f.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-white/60">{f.body}</p>
                </div>
              </GlassCard>
            </Reveal>
          ))}
          <Reveal className="md:col-span-6">
            <Shortcuts />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
