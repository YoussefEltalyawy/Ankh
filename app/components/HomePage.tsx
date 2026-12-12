"use client";

import { MotionConfig } from "framer-motion";

import LandHeader from "./LandHeader";
import Hero from "./landing/Hero";
import Capabilities from "./landing/Capabilities";
import Shift from "./landing/Shift";
import Inside from "./landing/Inside";
import Places from "./landing/Places";
import HowItWorks from "./landing/HowItWorks";
import Touches from "./landing/Touches";
import Pricing from "./landing/Pricing";
import Faq from "./landing/Faq";
import Closing from "./landing/Closing";

interface HomePageProps {
  isUserAuthenticated: boolean;
}

export default function HomePage({ isUserAuthenticated }: HomePageProps) {
  return (
    <MotionConfig reducedMotion="user">
      <div className="landing-root min-h-screen overflow-x-clip bg-[#fffdf9] font-manrope text-[#16130f] antialiased selection:bg-[#C0A062]/25">
        <LandHeader isAuthenticated={isUserAuthenticated} />
        <main>
          <Hero isAuthenticated={isUserAuthenticated} />
          <Capabilities />
          <Shift />
          <Inside />
          <Places />
          <HowItWorks />
          <Touches />
          <Pricing isAuthenticated={isUserAuthenticated} />
          <Faq />
          <Closing isAuthenticated={isUserAuthenticated} />
        </main>
      </div>
    </MotionConfig>
  );
}
