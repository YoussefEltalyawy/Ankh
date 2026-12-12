"use client";

import Link from "next/link";
import { signIn } from "next-auth/react";
import { ArrowRight } from "lucide-react";

interface CtaButtonProps {
  isAuthenticated: boolean;
  label?: string;
  size?: "sm" | "lg";
}

export default function CtaButton({ isAuthenticated, label, size = "lg" }: CtaButtonProps) {
  const text = label ?? (isAuthenticated ? "Open your dashboard" : "Start focusing, free");
  const className = `group inline-flex items-center justify-center gap-2 rounded-xl bg-white font-semibold text-black shadow-[0_10px_40px_-10px_rgba(255,255,255,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/90 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black ${
    size === "lg" ? "px-6 py-3.5 text-[15px]" : "px-4 py-2 text-sm"
  }`;
  const content = (
    <>
      {text}
      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
    </>
  );

  if (isAuthenticated) {
    return (
      <Link href="/dashboard" className={className}>
        {content}
      </Link>
    );
  }

  return (
    <button type="button" className={className} onClick={() => signIn("google", { callbackUrl: "/dashboard" })}>
      {content}
    </button>
  );
}
