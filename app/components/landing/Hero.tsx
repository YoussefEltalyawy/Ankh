"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { Timer, MapPin } from "lucide-react";
import CtaButton from "./CtaButton";
import BrowserFrame from "./BrowserFrame";
import { Cloud, Horizon, Sun } from "./LineArt";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero({ isAuthenticated }: { isAuthenticated: boolean }) {
  const frameRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: frameRef, offset: ["start end", "end start"] });
  const frameY = useTransform(scrollYProgress, [0, 0.5], [60, 0]);
  const cloudsY = useTransform(scrollYProgress, [0, 1], [0, -120]);

  return (
    <section className="relative overflow-hidden bg-[linear-gradient(180deg,#9fcdf0_0%,#c6e2f6_30%,#f3e4d2_68%,#fffdf9_100%)] pt-32 sm:pt-40">
      <motion.div style={{ y: cloudsY }} className="pointer-events-none absolute inset-0">
        <Sun className="absolute left-1/2 top-[300px] h-[520px] w-[520px] -translate-x-1/2 sm:top-[260px] sm:h-[760px] sm:w-[760px]" />
        <motion.div animate={{ x: [0, 24, 0] }} transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }} className="absolute left-[4%] top-[18%] w-28 sm:w-44">
          <Cloud />
        </motion.div>
        <motion.div animate={{ x: [0, -30, 0] }} transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }} className="absolute right-[6%] top-[12%] w-24 sm:w-36">
          <Cloud />
        </motion.div>
        <motion.div animate={{ x: [0, 18, 0] }} transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }} className="absolute right-[18%] top-[42%] hidden w-28 md:block">
          <Cloud />
        </motion.div>
        <motion.div animate={{ x: [0, -16, 0] }} transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }} className="absolute left-[14%] top-[48%] hidden w-20 md:block">
          <Cloud />
        </motion.div>
      </motion.div>

      <div className="relative mx-auto max-w-4xl px-5 text-center">
        <motion.a
          href="#inside"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease }}
          className="inline-flex items-center gap-2 rounded-full bg-white/70 py-1 pl-1 pr-3 text-[12px] font-medium text-[#4a4338] shadow-sm ring-1 ring-white backdrop-blur"
        >
          <span className="rounded-full bg-[#C0A062] px-2 py-0.5 text-[11px] font-semibold text-white">New</span>
          Pomodoro sessions and focus stats
        </motion.a>

        <motion.h1
          initial={{ opacity: 0, y: 24, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.9, delay: 0.08, ease }}
          className="mt-6 font-display text-[46px] font-semibold leading-[0.98] tracking-[-0.045em] text-[#16130f] sm:text-[80px]"
        >
          Do deep work,
          <br />
          somewhere beautiful.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.18, ease }}
          className="mx-auto mt-6 max-w-xl text-[16px] leading-relaxed text-[#4a4338] sm:text-[17px]"
        >
          Ankh is one calm tab for your tasks, notes, focus timer and music, set in hand-painted Egyptian places.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.26, ease }}
          className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <CtaButton isAuthenticated={isAuthenticated} />
          <a
            href="#inside"
            className="inline-flex h-12 items-center rounded-full bg-white/80 px-6 text-[15px] font-semibold text-[#16130f] shadow-sm ring-1 ring-black/[0.06] backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:bg-white"
          >
            See what&apos;s inside
          </a>
        </motion.div>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-4 text-[12px] text-[#6b6459]"
        >
          Free forever. Open source. Works in any browser.
        </motion.p>
      </div>

      <div ref={frameRef} className="relative mx-auto mt-14 max-w-[1180px] px-4 sm:mt-20 sm:px-8">
        <Horizon className="pointer-events-none absolute inset-x-0 bottom-[38%] w-full" />
        <motion.div
          style={{ y: frameY }}
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.1, delay: 0.3, ease }}
          className="relative"
        >
          <BrowserFrame>
            <Image
              src="/landing/dash-northCoastShore.webp"
              alt="The Ankh dashboard with Tasks, Notes and Stopwatch cards over the North Coast's Shore theme"
              width={1920}
              height={1200}
              priority
              sizes="(min-width: 1180px) 1120px, 94vw"
              className="h-auto w-full"
            />
          </BrowserFrame>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 1, ease }}
            className="absolute -left-2 top-[22%] hidden items-center gap-3 rounded-2xl bg-white/90 p-3 pr-5 shadow-[0_20px_50px_-20px_rgba(60,40,10,0.45)] ring-1 ring-black/[0.05] backdrop-blur md:flex lg:-left-10"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#fbf3e3] text-[#A8843F]">
              <Timer className="h-4 w-4" />
            </span>
            <span className="text-left">
              <span className="block text-[11px] font-medium text-[#8a8173]">Focus block</span>
              <span className="block text-sm font-semibold text-[#16130f]">25:00, linked to a task</span>
            </span>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 1.15, ease }}
            className="absolute -right-2 top-[58%] hidden items-center gap-3 rounded-2xl bg-white/90 p-3 pr-5 shadow-[0_20px_50px_-20px_rgba(60,40,10,0.45)] ring-1 ring-black/[0.05] backdrop-blur md:flex lg:-right-10"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#e6f4f3] text-[#19a89e]">
              <MapPin className="h-4 w-4" />
            </span>
            <span className="text-left">
              <span className="block text-[11px] font-medium text-[#8a8173]">Working from</span>
              <span className="block text-sm font-semibold text-[#16130f]">North Coast&apos;s Shore</span>
            </span>
          </motion.div>
        </motion.div>
      </div>
      <div className="h-16 sm:h-24" />
    </section>
  );
}
