"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useMotionTemplate, useScroll, useTransform } from "framer-motion";

export default function FocusMode() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const insetY = useTransform(scrollYProgress, [0.05, 0.6], [30, 0]);
  const insetX = useTransform(scrollYProgress, [0.05, 0.6], [22, 0]);
  const radius = useTransform(scrollYProgress, [0.05, 0.6], [28, 0]);
  const clipPath = useMotionTemplate`inset(${insetY}% ${insetX}% ${insetY}% ${insetX}% round ${radius}px)`;
  const imageScale = useTransform(scrollYProgress, [0.05, 0.6], [1.12, 1]);
  const introOpacity = useTransform(scrollYProgress, [0.12, 0.32], [1, 0]);
  const introY = useTransform(scrollYProgress, [0.12, 0.32], [0, -30]);
  const ctaOpacity = useTransform(scrollYProgress, [0.62, 0.75], [0, 1]);
  const fadeOut = useTransform(scrollYProgress, [0.85, 1], [0, 1]);

  return (
    <section id="focus" aria-labelledby="focus-title" className="scroll-mt-24">
      <div className="px-4 py-24 sm:hidden">
        <p className="text-center font-display text-3xl font-semibold tracking-[-0.03em] text-white">
          Go fullscreen. Let the rest disappear.
        </p>
        <p className="mx-auto mt-3 max-w-xs text-center text-sm text-white/65">One task, one timer and the view.</p>
        <div className="mt-8 rounded-[20px] border border-white/15 bg-white/[0.06] p-1.5 backdrop-blur-xl">
          <div className="relative aspect-[16/10] overflow-hidden rounded-[14px]">
            <Image
              src="/landing/fullscreen.webp"
              alt="Ankh fullscreen Pomodoro timer showing 25:00 over the North Coast's Shore theme"
              fill
              sizes="100vw"
              className="object-cover"
            />
          </div>
        </div>
        <div className="mt-6 flex justify-center">
          <Link
            href="/stopwatch/fullscreen"
            prefetch={false}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-sm font-medium text-white backdrop-blur-md"
          >
            Try the fullscreen timer
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
      <div ref={ref} className="relative hidden h-[280vh] sm:block">
      <div className="sticky top-0 h-screen overflow-hidden">
        <motion.div style={{ clipPath }} className="absolute inset-0">
          <motion.div style={{ scale: imageScale }} className="absolute inset-0">
            <Image
              src="/landing/fullscreen.webp"
              alt="Ankh fullscreen Pomodoro timer showing 25:00 over the North Coast's Shore theme"
              fill
              sizes="100vw"
              className="object-cover"
            />

          </motion.div>
        </motion.div>

        <motion.div
          style={{ opacity: introOpacity, y: introY }}
          className="pointer-events-none absolute inset-x-0 top-[9%] px-4 text-center sm:top-[11%]"
        >
          <h2 id="focus-title" className="font-display text-5xl font-semibold tracking-[-0.03em] text-white">
            Go fullscreen. Let the rest disappear.
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-white/65 sm:text-base">
            One task, one timer and the view. Keep scrolling.
          </p>
        </motion.div>

        <motion.div style={{ opacity: ctaOpacity }} className="absolute bottom-10 right-10 z-10">
          <Link
            href="/stopwatch/fullscreen"
            prefetch={false}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-sm font-medium text-white backdrop-blur-md transition-colors hover:bg-white/20"
          >
            Try the fullscreen timer
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </motion.div>

        <motion.div
          aria-hidden
          style={{ opacity: fadeOut }}
          className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-b from-transparent to-black"
        />
      </div>
      </div>
    </section>
  );
}
