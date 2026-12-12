"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Github, Move, Cloud as CloudIcon } from "lucide-react";
import Eyebrow from "./Eyebrow";
import Reveal from "./Reveal";
import { GITHUB_URL } from "./data";

const KEYS = [
  { key: "1", code: "1", label: "Tasks" },
  { key: "2", code: "2", label: "Notes" },
  { key: "3", code: "3", label: "Timer" },
  { key: "M", code: "m", label: "Music" },
  { key: "Esc", code: "Escape", label: "Close" },
];

const PRIORITIES = [
  { label: "High", className: "bg-[#fde8e8] text-[#c0392b]" },
  { label: "Medium", className: "bg-[#fdf3d8] text-[#a07a12]" },
  { label: "Low", className: "bg-[#e3f5e8] text-[#2f8a4c]" },
];

function Card({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={`h-full overflow-hidden rounded-[24px] bg-[#f8f5ef] p-6 ring-1 ring-black/[0.04] sm:p-7 ${className ?? ""}`}>{children}</div>;
}

function Title({ children, body }: { children: React.ReactNode; body: string }) {
  return (
    <div className="mt-6">
      <h3 className="text-[16px] font-semibold text-[#16130f]">{children}</h3>
      <p className="mt-1.5 text-[14px] leading-relaxed text-[#6b6459]">{body}</p>
    </div>
  );
}

function Keys() {
  const [pressed, setPressed] = useState<string | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ["INPUT", "TEXTAREA"].includes(target.tagName)) return;
      const match = KEYS.find((k) => k.code.toLowerCase() === e.key.toLowerCase());
      if (!match) return;
      setPressed(match.code);
      window.setTimeout(() => setPressed(null), 220);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="flex flex-wrap gap-2">
      {KEYS.map((k) => (
        <div key={k.code} className="flex flex-col items-center gap-1.5">
          <kbd
            className={`flex h-12 min-w-12 items-center justify-center rounded-xl bg-white px-3 font-sans text-[15px] font-semibold text-[#16130f] transition-all duration-150 ${
              pressed === k.code
                ? "translate-y-[3px] shadow-[0_0_0_0_#d9d2c5] ring-2 ring-[#C0A062]"
                : "shadow-[0_3px_0_0_#ddd6c9] ring-1 ring-black/[0.06]"
            }`}
          >
            {k.key}
          </kbd>
          <span className="text-[11px] text-[#8a8173]">{k.label}</span>
        </div>
      ))}
    </div>
  );
}

export default function Touches() {
  return (
    <section className="px-5 pb-24 sm:pb-36">
      <div className="mx-auto max-w-6xl">
        <Reveal className="text-center">
          <Eyebrow>Small touches</Eyebrow>
          <h2 className="mt-4 font-display text-[34px] font-semibold leading-[1.05] tracking-[-0.035em] text-[#16130f] sm:text-[52px]">
            <span className="text-[#a59c8e]">The details</span> that keep you in flow.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-3 md:grid-rows-2">
          <Reveal className="md:col-span-2">
            <Card>
              <Keys />
              <Title body="Open any panel without touching the mouse. Try pressing the keys now.">Keyboard first.</Title>
            </Card>
          </Reveal>

          <Reveal delay={0.05} className="md:row-span-2">
            <Card className="flex flex-col">
              <div className="relative mx-auto aspect-[780/1688] w-[62%] max-w-[220px] overflow-hidden rounded-[28px] border-[6px] border-[#16130f] shadow-[0_30px_60px_-30px_rgba(60,40,10,0.6)]">
                <Image src="/landing/mobile-cozyDamietta.webp" alt="Ankh on a phone in the Cozy Damietta theme" fill sizes="220px" className="object-cover" />
              </div>
              <div className="mt-auto">
                <Title body="On a phone the cards stack and the dock stays at the bottom.">Works on your phone.</Title>
              </div>
            </Card>
          </Reveal>

          <Reveal delay={0.08}>
            <Card>
              <div className="flex gap-2">
                {PRIORITIES.map((p) => (
                  <span key={p.label} className={`rounded-full px-3 py-1 text-[12px] font-semibold ${p.className}`}>
                    {p.label}
                  </span>
                ))}
              </div>
              <Title body="Filter by priority to see only what matters right now.">Priorities that mean something.</Title>
            </Card>
          </Reveal>

          <Reveal delay={0.11}>
            <Card>
              <div className="flex gap-3 text-[#A8843F]">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white ring-1 ring-black/[0.05]">
                  <Move className="h-5 w-5" />
                </span>
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white ring-1 ring-black/[0.05]">
                  <CloudIcon className="h-5 w-5" />
                </span>
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Ankh on GitHub"
                  className="flex h-11 w-11 items-center justify-center rounded-xl bg-white ring-1 ring-black/[0.05] transition hover:ring-black/20"
                >
                  <Github className="h-5 w-5" />
                </a>
              </div>
              <Title body="Drag and resize the cards, keep your data in your account, and read every line on GitHub.">Yours to arrange.</Title>
            </Card>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
