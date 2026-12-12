"use client";

import { useCallback, useEffect, useState, type CSSProperties } from "react";
import Image from "next/image";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { useTheme } from "next-themes";

import LandHeader from "./LandHeader";
import Hero from "./landing/Hero";
import PainPoints from "./landing/PainPoints";
import Features from "./landing/Features";
import DockTour from "./landing/DockTour";
import FocusMode from "./landing/FocusMode";
import ThemeGallery from "./landing/ThemeGallery";
import Faq from "./landing/Faq";
import Closing from "./landing/Closing";
import { LANDING_THEMES } from "./landing/data";

interface HomePageProps {
  isUserAuthenticated: boolean;
}

export default function HomePage({ isUserAuthenticated }: HomePageProps) {
  const { theme: savedTheme, setTheme } = useTheme();
  const [themeIndex, setThemeIndex] = useState(0);

  useEffect(() => {
    const index = LANDING_THEMES.findIndex((t) => t.id === savedTheme);
    if (index >= 0) setThemeIndex(index);
    // Only sync once from the saved dashboard theme on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const selectTheme = useCallback(
    (index: number) => {
      setThemeIndex(index);
      setTheme(LANDING_THEMES[index].id);
    },
    [setTheme]
  );

  const theme = LANDING_THEMES[themeIndex];

  return (
    <MotionConfig reducedMotion="user">
      <div
        className="landing-root relative min-h-screen overflow-x-clip bg-black font-manrope text-white antialiased selection:bg-white/20"
        style={{ "--accent": theme.accent } as CSSProperties}
      >
        <div aria-hidden className="fixed inset-0 z-0">
          <AnimatePresence initial={false}>
            <motion.div
              key={theme.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.2, ease: "easeInOut" }}
              className="absolute inset-0"
            >
              <Image src={theme.wallpaper} alt="" fill priority sizes="100vw" className="object-cover" />
            </motion.div>
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/60 to-black/80" />
        </div>

        <LandHeader isAuthenticated={isUserAuthenticated} />

        <main className="relative z-10">
          <Hero
            isAuthenticated={isUserAuthenticated}
            theme={theme}
            onSelectTheme={selectTheme}
            onPreviewTheme={setThemeIndex}
          />
          <PainPoints />
          <Features />
          <DockTour />
          <FocusMode />
          <ThemeGallery theme={theme} onSelectTheme={selectTheme} />
          <Faq />
          <Closing isAuthenticated={isUserAuthenticated} theme={theme} />
        </main>
      </div>
    </MotionConfig>
  );
}
