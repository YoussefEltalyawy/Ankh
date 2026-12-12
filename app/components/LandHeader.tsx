"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Github } from "lucide-react";
import { signIn, signOut } from "next-auth/react";
import CtaButton from "./landing/CtaButton";
import { GITHUB_URL } from "./landing/data";

const NAV_LINKS = [
  { href: "#features", label: "Features" },
  { href: "#focus", label: "Focus mode" },
  { href: "#themes", label: "Themes" },
  { href: "#faq", label: "FAQ" },
];

interface HeaderProps {
  isAuthenticated: boolean;
}

export default function LandHeader({ isAuthenticated }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-4 z-50 flex justify-center px-4"
    >
      <nav
        aria-label="Main"
        className={`flex w-full max-w-5xl items-center justify-between gap-4 rounded-2xl border px-3 py-2 backdrop-blur-xl transition-all duration-500 sm:rounded-[22px] ${
          scrolled
            ? "border-white/10 bg-black/40 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.6)]"
            : "border-white/[0.08] bg-white/[0.06]"
        }`}
      >
        <Link
          href="/"
          className="pl-2 font-manrope text-xl font-bold tracking-tight text-[var(--accent)] transition-colors duration-700"
        >
          Ankh
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="rounded-xl px-3.5 py-2 text-sm text-white/70 transition-colors hover:bg-white/[0.08] hover:text-white"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1.5">
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Ankh on GitHub"
            className="hidden h-9 w-9 items-center justify-center rounded-xl text-white/70 transition-colors hover:bg-white/[0.08] hover:text-white sm:flex"
          >
            <Github className="h-[18px] w-[18px]" />
          </a>
          <button
            type="button"
            onClick={() => (isAuthenticated ? signOut() : signIn("google", { callbackUrl: "/dashboard" }))}
            className="hidden rounded-xl px-3.5 py-2 text-sm text-white/70 transition-colors hover:bg-white/[0.08] hover:text-white sm:block"
          >
            {isAuthenticated ? "Sign out" : "Sign in"}
          </button>
          <CtaButton
            isAuthenticated={isAuthenticated}
            size="sm"
            label={isAuthenticated ? "Dashboard" : "Get started"}
          />
        </div>
      </nav>
    </motion.header>
  );
}
