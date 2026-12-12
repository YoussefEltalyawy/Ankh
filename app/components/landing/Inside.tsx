"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Eyebrow from "./Eyebrow";
import Reveal from "./Reveal";

const CARDS = [
  {
    title: "Tasks with priorities.",
    body: "Tag tasks High, Medium or Low, then search, filter and drag them into order.",
    src: "/landing/crop-tasks.webp",
    w: 992,
    h: 976,
    bg: "from-[#f6ead6] to-[#fdf8f0]",
  },
  {
    title: "Pomodoro, or just a stopwatch.",
    body: "Link a task, run a 25-minute focus block and take short or long breaks.",
    src: "/landing/crop-pomodoro.webp",
    w: 992,
    h: 976,
    bg: "from-[#d9ebf7] to-[#f5f9fc]",
  },
  {
    title: "Notes beside your work.",
    body: "A scratchpad for ideas, numbers and reminders, right next to your tasks.",
    src: "/landing/crop-notes.webp",
    w: 992,
    h: 976,
    bg: "from-[#e4eef1] to-[#f7fafb]",
  },
  {
    title: "Your own Spotify playlist.",
    body: "Paste any playlist link and play it without leaving the tab.",
    src: "/landing/crop-music.webp",
    w: 1040,
    h: 1800,
    bg: "from-[#f6dfd6] to-[#fdf6f2]",
  },
  {
    title: "See how you focused.",
    body: "Sessions completed, focus time, your streak and a chart of the week.",
    src: "/landing/crop-stats.webp",
    w: 800,
    h: 1480,
    bg: "from-[#efe6d3] to-[#fbf8f1]",
  },
  {
    title: "Six places to work from.",
    body: "Switch between hand-painted Egyptian scenes, from Alexandria to Cairo at night.",
    src: "/landing/crop-themes.webp",
    w: 720,
    h: 600,
    bg: "from-[#f3dccb] to-[#fcf5ef]",
  },
  {
    title: "Fullscreen focus.",
    body: "Hide everything but the clock and the view. Press Esc to come back.",
    src: "/landing/fullscreen.webp",
    w: 1920,
    h: 1200,
    bg: "from-[#f8e2c8] to-[#fdf7ef]",
  },
  {
    title: "One dock, one keypress.",
    body: "Tasks, notes, timer and music are always one click away, or press 1, 2, 3 or M.",
    src: "/landing/crop-dock.webp",
    w: 1080,
    h: 260,
    bg: "from-[#dfe9f3] to-[#f7f9fc]",
  },
];

export default function Inside() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [thumb, setThumb] = useState(0.3);

  const update = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setThumb(el.clientWidth / el.scrollWidth);
    setProgress(max > 0 ? el.scrollLeft / max : 0);
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const scrollBy = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    el.scrollBy({ left: dir * ((card?.offsetWidth ?? 360) + 16), behavior: "smooth" });
  };

  return (
    <section id="inside" className="scroll-mt-24 py-24 sm:py-36">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 md:flex-row md:items-end md:justify-between">
        <Reveal>
          <Eyebrow>Inside Ankh</Eyebrow>
          <h2 className="mt-4 max-w-2xl font-display text-[34px] font-semibold leading-[1.05] tracking-[-0.035em] text-[#16130f] sm:text-[52px]">
            <span className="text-[#a59c8e]">Plan it, time it, write it down.</span> All in one tab.
          </h2>
        </Reveal>
        <Reveal delay={0.1} className="flex items-center gap-3">
          <p className="max-w-[220px] text-[14px] leading-snug text-[#6b6459] md:text-right">Tasks, focus sessions, notes and music. Nothing else.</p>
          <div className="flex gap-2">
            <button type="button" aria-label="Previous" onClick={() => scrollBy(-1)} className="flex h-10 w-10 items-center justify-center rounded-full bg-white ring-1 ring-black/10 transition hover:ring-black/25">
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button type="button" aria-label="Next" onClick={() => scrollBy(1)} className="flex h-10 w-10 items-center justify-center rounded-full bg-white ring-1 ring-black/10 transition hover:ring-black/25">
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </Reveal>
      </div>

      <div
        ref={trackRef}
        onScroll={update}
        className="mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:px-[max(1.25rem,calc((100vw-72rem)/2+1.25rem))] [&::-webkit-scrollbar]:hidden"
      >
        {CARDS.map((card, i) => {
          const tall = card.h > card.w * 1.2;
          const wide = card.w > card.h * 2;
          return (
            <article key={card.title} data-card className="w-[300px] shrink-0 snap-start sm:w-[380px]">
              <div className={`group relative flex h-[340px] items-center justify-center overflow-hidden rounded-[24px] bg-gradient-to-b sm:h-[420px] ${card.bg}`}>
                <div
                  className={`relative overflow-hidden rounded-2xl shadow-[0_30px_60px_-25px_rgba(60,40,10,0.45)] ring-1 ring-black/5 transition-transform duration-700 ease-out group-hover:-translate-y-1.5 group-hover:scale-[1.02] ${
                    tall ? "h-[86%]" : wide ? "w-[88%]" : "w-[80%]"
                  }`}
                  style={{ aspectRatio: `${card.w} / ${card.h}` }}
                >
                  <Image src={card.src} alt={card.title} fill sizes="380px" className="object-cover" />
                </div>
              </div>
              <div className="mt-5 flex gap-3 px-1">
                <span className="pt-0.5 font-mono text-[12px] text-[#a59c8e]">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="text-[16px] font-semibold text-[#16130f]">{card.title}</h3>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-[#6b6459]">{card.body}</p>
                </div>
              </div>
            </article>
          );
        })}
        <div className="w-1 shrink-0" />
      </div>

      <div className="mx-auto mt-10 max-w-6xl px-5">
        <div className="relative ml-auto h-[3px] w-40 overflow-hidden rounded-full bg-black/[0.07]">
          <div
            className="absolute inset-y-0 rounded-full bg-[#16130f] transition-[left] duration-150"
            style={{ width: `${thumb * 100}%`, left: `${progress * (1 - thumb) * 100}%` }}
          />
        </div>
      </div>
    </section>
  );
}
