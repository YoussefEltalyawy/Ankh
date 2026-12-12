"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import Reveal from "./Reveal";
import type { LandingTheme } from "./data";
import { LANDING_THEMES } from "./data";

interface ThemeGalleryProps {
  theme: LandingTheme;
  onSelectTheme: (index: number) => void;
}

export default function ThemeGallery({ theme, onSelectTheme }: ThemeGalleryProps) {
  return (
    <section id="themes" aria-labelledby="themes-title" className="scroll-mt-28 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4">
        <Reveal className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <h2 id="themes-title" className="font-display text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl md:text-6xl">
              Six places to
              <br />
              get lost in work.
            </h2>
          </div>
          <p className="max-w-sm text-base text-white/60">
            Hand-painted scenes from across Egypt. Pick one here and it&apos;s waiting for you on your dashboard.
          </p>
        </Reveal>
      </div>

      <div className="mt-14 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-6 [scrollbar-width:none] lg:mx-auto lg:grid lg:max-w-6xl lg:grid-cols-6 lg:overflow-visible">
        {LANDING_THEMES.map((t, i) => {
          const active = t.id === theme.id;
          return (
            <motion.button
              key={t.id}
              type="button"
              onClick={() => onSelectTheme(i)}
              aria-pressed={active}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -10 }}
              className={`group relative aspect-[3/4.4] w-[62vw] shrink-0 snap-center overflow-hidden rounded-3xl border-2 text-left transition-colors duration-300 sm:w-[38vw] lg:w-auto ${
                active ? "border-[#C0A062] ring-1 ring-[#C0A062]/30" : "border-white/10 hover:border-white/25"
              }`}
            >
              <Image
                src={t.wallpaper}
                alt={`${t.name} theme`}
                fill
                sizes="(max-width: 1024px) 62vw, 190px"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
              {active && (
                <span className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-[#C0A062] text-black">
                  <Check className="h-4 w-4" />
                </span>
              )}
              <div className="absolute inset-x-0 bottom-0 p-4">
                <p className="text-[11px] uppercase tracking-[0.18em]" style={{ color: t.accent }}>
                  {t.place}
                </p>
                <p className="mt-1 font-display text-lg font-semibold leading-tight text-white">{t.name}</p>
              </div>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}
