"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Github } from "lucide-react";
import CtaButton from "./landing/CtaButton";
import { AnkhMark } from "./landing/LineArt";
import { GITHUB_URL } from "./landing/data";

const NAV_LINKS = [
  { href: "#inside", label: "Features" },
  { href: "#places", label: "Themes" },
  { href: "#how", label: "How it works" },
  { href: "#faq", label: "FAQ" },
];

export default function LandHeader({ isAuthenticated }: { isAuthenticated: boolean }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-50 flex justify-center px-3 sm:top-4">
      <nav
        className={`pointer-events-auto flex w-full max-w-[720px] items-center justify-between gap-2 rounded-full border py-1.5 pl-4 pr-1.5 backdrop-blur-xl transition-all duration-500 ${
          scrolled ? "border-black/[0.06] bg-white/85 shadow-[0_8px_30px_-12px_rgba(60,40,10,0.25)]" : "border-black/[0.06] bg-white/70"
        }`}
      >
        <Link href="/" className="flex items-center gap-2 text-[#16130f]">
          <AnkhMark className="h-5 w-5 text-[#C0A062]" />
          <span className="font-display text-lg font-semibold tracking-tight">Ankh</span>
        </Link>
        <div className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-3 py-1.5 text-[13px] font-medium text-[#4a4338] transition-colors hover:bg-black/[0.04] hover:text-[#16130f]"
            >
              {link.label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-1">
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Ankh on GitHub"
            className="hidden h-9 w-9 items-center justify-center rounded-full text-[#4a4338] transition-colors hover:bg-black/[0.04] sm:flex"
          >
            <Github className="h-4 w-4" />
          </a>
          <CtaButton isAuthenticated={isAuthenticated} variant="dark" size="sm" label={isAuthenticated ? "Dashboard" : "Open Ankh"} />
        </div>
      </nav>
    </header>
  );
}
