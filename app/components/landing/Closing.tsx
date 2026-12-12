"use client";

import Image from "next/image";
import CtaButton from "./CtaButton";
import Reveal from "./Reveal";
import { CONTACT_EMAIL, GITHUB_URL } from "./data";
import type { LandingTheme } from "./data";

interface ClosingProps {
  isAuthenticated: boolean;
  theme: LandingTheme;
}

export default function Closing({ isAuthenticated, theme }: ClosingProps) {
  return (
    <>
      <section aria-labelledby="closing-title" className="px-4 pb-24 pt-12 sm:pb-32">
        <Reveal className="mx-auto max-w-6xl">
          <div className="relative overflow-hidden rounded-[32px] border border-white/15 px-6 py-24 text-center sm:py-32">
            <Image src={theme.wallpaper} alt="" fill sizes="(max-width: 1200px) 100vw, 1152px" className="object-cover" />
            <div className="absolute inset-0 bg-black/40" />
            <div className="relative mx-auto max-w-2xl">
              <h2 id="closing-title" className="font-display text-4xl font-semibold tracking-[-0.03em] text-white sm:text-6xl md:text-7xl">
                Take a breath.
                <br />
                Press start.
              </h2>
              <p className="mx-auto mt-5 max-w-md text-base text-white/80 sm:text-lg">
                Your next focus session is one click away. Free, with Google sign-in.
              </p>
              <div className="mt-9 flex justify-center">
                <CtaButton isAuthenticated={isAuthenticated} />
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <footer className="border-t border-white/10 bg-black/30 px-4 py-12 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="font-manrope text-xl font-bold text-[var(--accent)] transition-colors duration-700">Ankh</p>
            <p className="mt-2 max-w-xs text-sm text-white/50">A calm, beautiful workspace for deep work.</p>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-12 gap-y-2 text-sm sm:grid-cols-3">
            <a href="#features" className="text-white/60 transition-colors hover:text-white">Features</a>
            <a href="#focus" className="text-white/60 transition-colors hover:text-white">Focus mode</a>
            <a href="#themes" className="text-white/60 transition-colors hover:text-white">Themes</a>
            <a href="#faq" className="text-white/60 transition-colors hover:text-white">FAQ</a>
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="text-white/60 transition-colors hover:text-white">GitHub</a>
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-white/60 transition-colors hover:text-white">Contact</a>
          </nav>
        </div>
        <p className="mx-auto mt-10 max-w-6xl text-xs text-white/35">© {new Date().getFullYear()} Ankh. Made in Egypt.</p>
      </footer>
    </>
  );
}
