import { Check, Github } from "lucide-react";
import CtaButton from "./CtaButton";
import Eyebrow from "./Eyebrow";
import Reveal from "./Reveal";
import { Cloud } from "./LineArt";
import { GITHUB_URL } from "./data";

const INCLUDED = [
  "Unlimited tasks and notes",
  "Pomodoro and stopwatch with focus stats",
  "All six Egyptian themes",
  "Spotify playlists in the music drawer",
  "Fullscreen focus and keyboard shortcuts",
];

export default function Pricing({ isAuthenticated }: { isAuthenticated: boolean }) {
  return (
    <section className="relative overflow-hidden bg-[linear-gradient(180deg,#fffdf9_0%,#c6e2f6_30%,#d6eaf7_60%,#fffdf9_100%)] px-5 py-24 sm:py-36">
      <Cloud className="pointer-events-none absolute left-[4%] top-[10%] w-28 sm:left-[6%] sm:top-[22%] sm:w-48" />
      <Cloud className="pointer-events-none absolute right-[8%] top-[34%] w-24 sm:w-40" />
      <Cloud className="pointer-events-none absolute bottom-[18%] left-[16%] hidden w-28 md:block" />

      <div className="relative mx-auto max-w-6xl text-center">
        <Reveal>
          <Eyebrow>Pricing</Eyebrow>
          <h2 className="mt-4 font-display text-[40px] font-semibold leading-[1] tracking-[-0.04em] text-[#16130f] sm:text-[64px]">
            Free. Actually free.
          </h2>
          <p className="mx-auto mt-5 max-w-md text-[15px] leading-relaxed text-[#4a4338]">
            No trial, no tiers, no card. Ankh is open source, so you can read every line.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mx-auto mt-12 max-w-md rounded-[28px] bg-white/80 p-7 text-left shadow-[0_40px_80px_-40px_rgba(30,60,100,0.45)] ring-1 ring-white backdrop-blur-xl sm:p-9">
            <p className="text-[14px] font-semibold text-[#16130f]">Ankh</p>
            <p className="mt-2 flex items-baseline gap-2">
              <span className="font-display text-6xl font-semibold tracking-tight text-[#16130f]">$0</span>
              <span className="text-[14px] text-[#8a8173]">forever</span>
            </p>
            <ul className="mt-7 space-y-3">
              {INCLUDED.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[14px] text-[#4a4338]">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C0A062]" />
                  {item}
                </li>
              ))}
            </ul>
            <CtaButton isAuthenticated={isAuthenticated} className="mt-8 w-full" />
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-white text-[15px] font-semibold text-[#16130f] ring-1 ring-black/10 transition hover:ring-black/20"
            >
              <Github className="h-4 w-4" />
              Star on GitHub
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
