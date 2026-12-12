"use client";

import { motion } from "framer-motion";
import { Music2, Globe, Smartphone, Keyboard, Maximize2, LogIn, Timer, ListChecks } from "lucide-react";

const ITEMS = [
  { icon: Music2, label: "Spotify playlists" },
  { icon: LogIn, label: "Google sign-in" },
  { icon: Globe, label: "Any modern browser" },
  { icon: Smartphone, label: "Phone and tablet" },
  { icon: Keyboard, label: "Keyboard shortcuts" },
  { icon: Maximize2, label: "Fullscreen timer" },
  { icon: Timer, label: "Pomodoro and stopwatch" },
  { icon: ListChecks, label: "Priority tasks" },
];

export default function Capabilities() {
  return (
    <section aria-label="What Ankh works with" className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-5 pb-20 sm:pb-28 md:flex-row md:gap-10">
      <p className="shrink-0 text-center text-[13px] leading-snug text-[#8a8173] md:w-48 md:text-left">
        Everything you need for a work session, in one tab.
      </p>
      <div className="relative w-full overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
        <motion.div
          className="flex w-max gap-10"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
        >
          {[...ITEMS, ...ITEMS].map((item, i) => (
            <span key={i} className="flex items-center gap-2 whitespace-nowrap text-[15px] font-semibold text-[#9b9285]">
              <item.icon className="h-4 w-4" />
              {item.label}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
